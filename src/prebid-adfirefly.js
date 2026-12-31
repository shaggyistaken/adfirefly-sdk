// Official AdFirefly Prebid.js Header Bidding Adapter (OpenRTB 2.6 / Banner & VAST 4.2 Video)
// Live CDN copy: https://adfirefly.com/prebid-adfirefly.js
// Publisher portal & docs: https://adfirefly.com/dashboard | https://adfirefly.com/dsp
(() => {
  const ENDPOINT = 'https://adfirefly.com/hb/bid';

  function normSizes(bid) {
    const raw = (bid.mediaTypes && bid.mediaTypes.banner && bid.mediaTypes.banner.sizes) || bid.sizes || [[300, 250]];
    const list = Array.isArray(raw[0]) ? raw : [raw];
    return list.filter((s) => Array.isArray(s) && s.length >= 2).map((s) => `${Number(s[0])}x${Number(s[1])}`);
  }

  function getFloor(bid) {
    let floor = Number((bid.params && bid.params.floor) || 0) || 0;
    if (typeof bid.getFloor === 'function') {
      try {
        const res = bid.getFloor({
          currency: 'USD',
          mediaType: bid.mediaTypes && bid.mediaTypes.video ? 'video' : 'banner',
          size: '*',
        });
        if (res && res.currency === 'USD' && Number(res.floor) > floor) floor = Number(res.floor);
      } catch {}
    }
    return floor;
  }

  function withTrackers(bid) {
    let html = String(bid.adm || '');
    if (bid.impUrl && !html.includes(bid.impUrl)) {
      html += `<img src="${String(bid.impUrl).replace(/"/g, '&quot;')}" width="1" height="1" alt="" style="position:absolute;width:1px;height:1px;opacity:0;pointer-events:none">`;
    }
    if (bid.viewUrl) {
      const safeUrl = JSON.stringify(String(bid.viewUrl)).replace(/<\//g, '<\\/');
      const threshold = Number(bid.w) * Number(bid.h) >= 242500 ? 0.3 : 0.5;
      html += `<script>(function(){if(!("IntersectionObserver"in window))return;var u=${safeUrl},n=${threshold},t=0,f=0,v=0,el=document.querySelector(".af-unit")||document.body;function clr(){if(t){clearTimeout(t);t=0;}}function done(){clr();io.disconnect();document.removeEventListener("visibilitychange",sync);}function sync(){if(f)return;if(v&&!document.hidden){if(!t)t=setTimeout(function(){f=1;done();(new Image()).src=u;},1000);}else clr();}var io=new IntersectionObserver(function(es){var e=es[es.length-1];v=Boolean(e&&e.isIntersecting&&e.intersectionRatio>=n);sync();},{threshold:[0,n]});document.addEventListener("visibilitychange",sync);if(el)io.observe(el);})();</script>`;
    }
    return html;
  }

  const spec = {
    code: 'adfirefly',
    supportedMediaTypes: ['banner', 'video'],
    isBidRequestValid: (bid) => Boolean(bid && bid.params && bid.params.publisherId),
    buildRequests: (validBidRequests, bidderRequest) => {
      const byPub = new Map();
      for (const bid of validBidRequests) {
        const pub = String(bid.params.publisherId);
        const list = byPub.get(pub) || [];
        list.push(bid);
        byPub.set(pub, list);
      }
      const gpc = Boolean(typeof navigator !== 'undefined' && navigator.globalPrivacyControl);
      const reqs = [];
      for (const [pub, list] of byPub) {
        const coppa = list.some((b) => b.params && b.params.coppa);
        const slots = list.map((b) => ({
          id: b.bidId,
          slot: b.params.slot || b.adUnitCode || 'header-bid',
          floor: getFloor(b),
          mediaType: b.mediaTypes && b.mediaTypes.video ? 'video' : 'banner',
          sizes: normSizes(b),
        }));
        reqs.push({
          method: 'POST',
          url: ENDPOINT,
          data: JSON.stringify({
            auctionId: bidderRequest?.auctionId || '',
            publisher: pub,
            coppa,
            gpc,
            page: bidderRequest?.refererInfo?.page || (typeof location !== 'undefined' ? location.href : ''),
            gdpr: Boolean(bidderRequest?.gdprConsent?.gdprApplies),
            gdprConsent: bidderRequest?.gdprConsent?.consentString || '',
            usPrivacy: bidderRequest?.uspConsent || (gpc ? '1YYN' : ''),
            gpp: bidderRequest?.gppConsent?.gppString || '',
            gppSid: bidderRequest?.gppConsent?.applicableSections || [],
            slots,
          }),
          options: { contentType: 'application/json', withCredentials: false },
        });
      }
      return reqs.length === 1 ? reqs[0] : reqs;
    },
    interpretResponse: (serverResponse) => {
      const bids = (serverResponse?.body?.bids || []).filter((b) => !b.isHouse && b.cpm > 0);
      return bids.map((b) => {
        const base = {
          requestId: b.impId,
          cpm: b.cpm,
          width: b.w,
          height: b.h,
          creativeId: b.crid,
          currency: 'USD',
          netRevenue: true,
          ttl: 300,
          meta: { advertiserDomains: Array.isArray(b.adomain) ? b.adomain : [] },
          ...(b.dealId ? { dealId: b.dealId } : {}),
        };
        if (b.mediaType === 'video') {
          return { ...base, mediaType: 'video', ...(b.vastXml ? { vastXml: b.vastXml } : {}), vastUrl: b.vastUrl || '' };
        }
        return { ...base, mediaType: 'banner', ad: withTrackers(b) };
      });
    },
  };

  if (typeof window !== 'undefined') {
    if (window.pbjs && typeof window.pbjs.registerBidder === 'function') {
      window.pbjs.registerBidder(spec);
    }
    window.adfireflyPrebidSpec = spec;
  }
})();
