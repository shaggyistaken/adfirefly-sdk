# adfirefly-sdk

Official open-source toolkit for **[AdFirefly](https://adfirefly.com)** — an independent programmatic SSP & direct ad network where **publishers keep a published flat 80%** (AdFirefly keeps 20%), with OpenRTB 2.6 auctions, Prebid.js header bidding, VAST 4.2 video, multi-size responsive tags, and zero tracking cookies.

- **Live Developer Docs (GitHub Pages):** [shaggyistaken.github.io/adfirefly-sdk](https://shaggyistaken.github.io/adfirefly-sdk/)
- **Join free as a publisher (2 minutes):** [adfirefly.com/signup/publisher](https://adfirefly.com/signup/publisher)
- **Publisher overview & 80/20 math:** [adfirefly.com/publishers](https://adfirefly.com/publishers)
- **HTML5 & Browser Game Ad Network (80% share):** [adfirefly.com/games](https://adfirefly.com/games)
- **2027 Direct Supply Media Kit (PDF):** [adfirefly.com/assets/adfirefly-media-kit.pdf](https://adfirefly.com/assets/adfirefly-media-kit.pdf)

## What's Inside (`v1.1.0`)

1. **Zero-Dependency IAB `ads.txt` / `app-ads.txt` 1.1 Validator (`src/adstxt-validator.mjs`)** — CLI & ES module validating records, `DIRECT` / `RESELLER` typos, duplicates, conflicts, and directives (`OWNERDOMAIN`, `MANAGERDOMAIN`, `CONTACT`, `SUBDOMAIN`).
2. **Prebid.js Header Bidding Adapter (`src/prebid-adfirefly.js`)** — Banner & VAST 4.2 video bidder adapter with MRC viewability tracking, `getFloor()` support, and GDPR / GPP / US Privacy / GPC / COPPA signaling.
3. **React & Next.js Component (`integrations/react/AdFireflySlot.jsx`)** — Zero-CLS multi-size component ready for App Router or Pages.
4. **WordPress Plugin & Shortcode (`integrations/wordpress/adfirefly-ads.php`)** — Drop-in `[adfirefly pub="YOUR_PUB_ID" slot="in-article" size="728x90,300x250"]` shortcode with async script loading.
5. **HTML5 Browser Game Integration Guide (`integrations/html5-games/README.md`)** — Side-rail, leaderboard, mobile anchor, VAST 4.2 video & direct-sponsorship footer link.

## 2-Minute Publisher Quick Start

1. Create a free account at **[adfirefly.com/signup/publisher](https://adfirefly.com/signup/publisher)** to get your Publisher ID (`pub-...`).
2. Add your 1-line authorization to `https://yourdomain.com/ads.txt`:
   ```text
   adfirefly.com, YOUR_PUB_ID, DIRECT
   ```
3. Paste one multi-size responsive tag (or use React, WordPress, Prebid.js, Google Ad Manager, or VAST 4.2):
   ```html
   <ins class="adfirefly-slot"
     data-publisher="YOUR_PUB_ID"
     data-slot="in-article"
     data-size="728x90,300x250"
     data-floor="0.50"></ins>
   <script async src="https://adfirefly.com/tag.js"></script>
   ```
4. Non-exclusive: keep AdSense, Prebid, or any other network running alongside AdFirefly.

## Validate `ads.txt`

```bash
node src/adstxt-validator.mjs ./ads.txt
```

Or import it programmatically in Node.js 18+:

```js
import { validateAdsTxt } from 'adfirefly-sdk';

const result = validateAdsTxt(`
adfirefly.com, pub-example, DIRECT
OWNERDOMAIN=example.com
`);
console.log(result);
```

Prefer zero installs? Use the free, zero-upload **[browser IAB ads.txt validator](https://adfirefly.com/ads-txt)**.

## Prebid.js Integration

Load the live adapter from `https://adfirefly.com/prebid-adfirefly.js` (or bundle `src/prebid-adfirefly.js`):

```html
<script async src="https://adfirefly.com/prebid-adfirefly.js"></script>
<script>
  pbjs.que.push(function () {
    pbjs.addAdUnits([{
      code: 'in-article',
      mediaTypes: { banner: { sizes: [[300, 250], [728, 90]] } },
      bids: [{
        bidder: 'adfirefly',
        params: { publisherId: 'YOUR_PUB_ID', slot: 'in-article', floor: 0.50 }
      }]
    }]);
  });
</script>
```

## Free Publisher & AdTech Tools

- **[IAB ads.txt Validator (Browser)](https://adfirefly.com/ads-txt)** — line-by-line syntax & duplicate cleaner with instant download
- **[9 Free AdTech Calculators](https://adfirefly.com/calculators)** — CPM, eCPM, RPM, CPC, CTR, CPA & statistical ad-lift testing
- **[Website & HTML5 Game RPM Worksheet](https://adfirefly.com/earnings)** — model real 80% publisher earnings from your traffic
- **[Compare Ad Networks & Minimums](https://adfirefly.com/compare)** — side-by-side thresholds & rev-shares across AdSense, Mediavine, Raptive, OMS, LoopMe & AdFirefly
- **[OpenRTB 2.6 DSP Specs & Live Bid Validator](https://adfirefly.com/dsp)** — direct 1-hop `DIRECT` supply documentation
- **[sellers.json](https://adfirefly.com/sellers.json)** — public IAB Tech Lab 1.0 authorized sellers file

## Companion Open-Source Packages (MIT)

- **[iab-ads-txt-tools](https://github.com/shaggyistaken/iab-ads-txt-tools)** ([docs](https://shaggyistaken.github.io/iab-ads-txt-tools/)) — standalone zero-dependency IAB Tech Lab `ads.txt` 1.1, `app-ads.txt` & `sellers.json` 1.0 linter and cross-validator (ESM + CLI).
- **[openrtb-26-validator](https://github.com/shaggyistaken/openrtb-26-validator)** ([docs](https://shaggyistaken.github.io/openrtb-26-validator/)) — standalone zero-dependency OpenRTB 2.6 `BidRequest`/`BidResponse`, `SupplyChain` (`schain` 1.0) & VAST 4.2 validator + 80/20 clearing helper (ESM + CLI).

## License

MIT © 2026 [AdFirefly](https://adfirefly.com) (`hello@adfirefly.com`)
