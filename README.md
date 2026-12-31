# adfirefly-sdk

Official open-source toolkit for **[AdFirefly](https://adfirefly.com)** — a transparent programmatic SSP & direct ad exchange with a published **80% publisher / 20% exchange** revenue split, OpenRTB 2.6 auctions, Prebid.js header bidding, VAST 4.2 video, and zero-cookie ad delivery.

## Included Utilities

1. **Zero-Dependency IAB `ads.txt` / `app-ads.txt` 1.1 Validator (`src/adstxt-validator.mjs`)** — CLI & ES module validating records, `DIRECT` / `RESELLER` typos, duplicates, conflicts, and directives (`OWNERDOMAIN`, `MANAGERDOMAIN`, `CONTACT`, `SUBDOMAIN`).
2. **Prebid.js Header Bidding Adapter (`src/prebid-adfirefly.js`)** — Banner & VAST 4.2 video bidder adapter with MRC viewability tracking, `getFloor()` support, and GDPR / GPP / US Privacy / GPC / COPPA signaling.

## Quick Start: Validate `ads.txt`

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
- **[OpenRTB 2.6 DSP Integration Specs](https://adfirefly.com/dsp)** — direct 1-hop `DIRECT` supply documentation
- **[sellers.json](https://adfirefly.com/sellers.json)** — public IAB Tech Lab 1.0 authorized sellers file

## License

MIT © 2026 [AdFirefly](https://adfirefly.com) (`hello@adfirefly.com`)
