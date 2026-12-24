# Meridian

An interactive website, in English and Arabic, that turns 41 months of Wide World Importers records into one instrument you can explore.

**[Open the live site](https://omarrez2.github.io/meridian-intelligence/)** · [العربية](https://omarrez2.github.io/meridian-intelligence/?lang=ar) · [Case study](https://omarrez2.github.io/projects/meridian-supply-chain-intelligence/) · [Power BI, SQL and Python source](https://github.com/OmarRez2/wide-world-importers-supply-chain-analytics)

[![Meridian's home page: the title WWI Supply Chain Intelligence over a dark sky of data points held inside a brass dial, with buttons to open the Observatory or begin the story.](docs/screenshots/release/atlas.png)](https://omarrez2.github.io/meridian-intelligence/)

## Meridian and the Power BI report are two different things

They describe the same business, but they are separate pieces of work.

| | Meridian | Power BI report |
|---|---|---|
| What it is | A web application | An eight-page report on a semantic model with 71 measures |
| Who made it | Designed and built by Omar Rezk | Our team's DEPI graduation project. Ahmed Saleh Abdelzaher supplied the report. |
| Data behind it | Totals aggregated from the project's 16 CSV exports | The project's SQL Server warehouse |
| Where to find it | This repository | [wide-world-importers-supply-chain-analytics](https://github.com/OmarRez2/wide-world-importers-supply-chain-analytics) |
| Review status | Its own analysis is labelled "not reviewed by the team" | Formal team approval is still pending |

## What you can explore

| Page | What it is for |
|---|---|
| [Atlas](https://omarrez2.github.io/meridian-intelligence/#/) | The opening story, told by one scene that moves from raw records to an ordered model |
| [Overview](https://omarrez2.github.io/meridian-intelligence/#/overview) | The project's question, scope and deliverables |
| [Observatory](https://omarrez2.github.io/meridian-intelligence/#/observatory) | Sales, orders, purchasing, inventory, suppliers and customers, with shared filters, a monthly drill-down and a definition for every metric |
| [Data journey](https://omarrez2.github.io/meridian-intelligence/#/journey) | How a record travels from the source system to a chart |
| [Insights](https://omarrez2.github.io/meridian-intelligence/#/insights) | Team findings and the website's own analysis, each with its evidence, limits and advice |
| [Analytics Lab](https://omarrez2.github.io/meridian-intelligence/#/lab) | Statements marked as a finding, calculation, hypothesis or recommendation, worked out when the page loads |
| [Decision Simulator](https://omarrez2.github.io/meridian-intelligence/#/simulator) | Price, volume, supplier, recovery and stock scenarios on the recorded gross profit |
| [Engineering](https://omarrez2.github.io/meridian-intelligence/#/engineering) | The data model, quality rules and technical notes |
| [Team](https://omarrez2.github.io/meridian-intelligence/#/team) | Who did what in the graduation project |
| [Presentation mode](https://omarrez2.github.io/meridian-intelligence/#/present) | 16 slides you can drive from the keyboard, in both languages |

![The Observatory, showing sales by month, product family and customer segment with filters across the top.](docs/screenshots/release/observatory.png)

### The Decision Simulator

It answers "what would have to be true for this decision to pay?"

- Every scenario is a bridge whose steps add up exactly to the change in gross profit.
- It shows how much of that change rests on an assumption instead of a decision.
- It finds the loss of volume at which a price change stops paying.
- Two scenarios can be compared side by side and shared as a link.

The results are arithmetic on recorded profit. They are not forecasts.

![The Decision Simulator with a price scenario on the four mask sizes that sell below cost, and the profit bridge it produces.](docs/screenshots/release/simulator.png)

## How the numbers are checked

```mermaid
flowchart LR
  CSV["16 read-only CSV exports"] --> BUILD["build-real-dataset.py<br/>aggregates only"]
  BUILD --> JSON["dataset.json"]
  JSON --> VALIDATE["validate.ts<br/>data contract, 13 benchmarks"]
  VALIDATE --> ADAPTER["adapter.ts"]
  ADAPTER --> PAGES["Pages, Lab and Simulator"]
  ADAPTER --> SKY["Three.js scene"]
```

- 13 benchmarks from the team's SQL work must match before any figure is shown. They run through the same metric code as the Observatory.
- `npm test` covers the data contract, the Lab and the Simulator. The deploy workflow runs it first, so a mismatch stops the release.
- Only aggregates are published. Customer labels are pseudonyms, and there are no names, contacts or addresses.

![The data journey page in Arabic, laid out from right to left, with records moving through the source, quality, ETL, validation, model and report stages.](docs/screenshots/release/journey.png)

Every page works in both languages. This is the data journey in Arabic, laid out from right to left.

More detail: [data architecture](docs/data-architecture.md), [export contract](docs/export-contract.md) and [design system](docs/design-system.md).

## How it is built

| Area | Tools |
|---|---|
| Application | TypeScript and Vite, with no UI framework and no backend |
| Scene | Three.js with custom GLSL: one particle scene shared by every page |
| Charts | d3-array, d3-scale and d3-shape with the project's own chart components |
| Motion | GSAP. It follows the reduced-motion setting and has a pause button |
| Checks | Node test runner, Playwright Core and axe-core |

```sh
npm ci
npm run dev        # http://127.0.0.1:5173
npm test           # data, Lab and Simulator tests
npm run build      # production files in dist/
```

With the development server running, `scripts/smoke.mjs`, `check-keyboard.mjs`, `check-a11y.mjs` and `check-data-modes.mjs` test the site in Chrome. Every push to `main` is tested, built and [published to GitHub Pages](docs/deployment/github-pages.md).

## Limits

- The data covers January 2013 to May 2016, so 2016 is a partial year.
- Stock is one snapshot at the end of that period.
- The site has been checked in Chrome on Windows and in emulated phones. Safari, Firefox, screen readers and real devices have not been tested.
- The archived design pages under `#/directions` are in English only.

## Third-party notices

| Component | Licence |
|---|---|
| WideWorldImporters sample database (Microsoft) | MIT |
| three.js | MIT |
| d3-array, d3-scale, d3-shape | ISC |
| GSAP | GreenSock Standard "no charge" licence |
| Cormorant Garamond, IBM Plex Sans (and Arabic and Condensed), Amiri, via Fontsource | SIL Open Font License 1.1 |

---

Designed and built by [Omar Rezk](https://omarrez2.github.io) · [LinkedIn](https://www.linkedin.com/in/omar-rezk-70868b211/) · [More projects](https://omarrez2.github.io/projects/)
