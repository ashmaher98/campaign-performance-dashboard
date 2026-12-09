# Campaign Performance Dashboard

Compare advertising and engagement results with transparent, weighted marketing metrics.

A lightweight, dependency-free tool for small marketing teams, community organisations and independent practitioners who need straightforward reporting without specialised software.

**Status:** Initial release (v0.1.0). Sample data is fictional; no claims about existing usage, downloads or contributors are made.

## Features

- Enter campaign results across channels and filter by channel.
- Compare impressions, clicks, conversions, spend and attributed revenue.
- Calculate aggregate CTR, conversion rate, CPC, CPA and ROAS from totals, not averages of individual ratios.
- Visualise conversions by channel and export the filtered results as CSV.

## Metric definitions

CTR = clicks ÷ impressions × 100; conversion rate = conversions ÷ clicks × 100; CPC = spend ÷ clicks; CPA = spend ÷ conversions; ROAS = attributed revenue ÷ ad spend. A zero denominator produces an undefined metric (shown as a dash in the interface and blank in CSV). ROAS is not profit or ROI. Ensure all records share a reporting period and attribution methodology; do not sum overlapping audiences as unique reach.

## Quick start

1. Download or clone this repository.
2. Open `index.html` directly in a modern browser.
3. Explore the fictional example, then clear it and enter your own figures.
4. Export CSV for sharing or reporting.

No installation, backend, API key or external service is needed. Browser local storage retains edits where supported. CSV exports are local downloads. Currency selection changes the display, not the underlying quantities; it does not convert currencies.

## Development and tests

The interface uses plain HTML, CSS and JavaScript. The calculations are separated into `metrics.js` and tested with Node's built-in test runner:

```sh
node --test metrics.test.js
```

Use Node.js 18 or newer to run tests. The browser application itself does not require Node.js.

## Roadmap

- Accessible keyboard navigation improvements and screen reader testing
- CSV import with validation and mapping
- Multiple saved projects and shareable report exports
- Additional real-world examples and contribution guides

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Feedback from marketers, developers and community organisations is welcome.

## Licence

MIT — see [LICENSE](LICENSE).
