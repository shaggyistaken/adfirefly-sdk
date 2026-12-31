# HTML5 Browser Game Integration Guide

Monetize instant-play HTML5 games with zero layout shift (`0.00 CLS`), cookie-free frequency caps, and a flat **80% publisher / 20% AdFirefly** split.

## Recommended High-Viewability Slots

| Placement | Recommended Sizes | Best For |
|---|---|---|
| Game Side Rail | `300x600,300x250` | Adjacent to desktop game canvas (active dwell time) |
| Game Top / Header | `728x90,970x250,300x250` | Above-the-fold desktop & tablet play pages |
| Mobile Sticky Anchor | `320x50` | iOS & Android mobile web gameplay |
| Between-Level Video | VAST 4.2 (`640x360` / `1280x720`) | Interstitial / rewarded video players |

## Drop-In Display Tag

```html
<ins class="adfirefly-slot"
  data-publisher="YOUR_PUB_ID"
  data-slot="game_rail"
  data-size="300x600,300x250"
  data-floor="0.50"></ins>
<script async src="https://adfirefly.com/tag.js"></script>
```

## VAST 4.2 Video Tag

```text
https://adfirefly.com/vast?pub=YOUR_PUB_ID&slot=between_levels&w=640&h=360
```

## Direct Sponsorship Footer Link

Let indie game studios and sponsors book directly on your site (`$50+` self-serve, you keep `80%`):

```html
<a href="https://adfirefly.com/dashboard/campaigns/new?site=yourdomain.com">Advertise on yourdomain.com</a>
```

Get your Publisher ID and `ads.txt` line free in under 2 minutes at [adfirefly.com/signup/publisher](https://adfirefly.com/signup/publisher).
