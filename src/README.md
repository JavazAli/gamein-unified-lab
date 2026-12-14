# GAMEIN — Unified Supply, Retail and Delivery Lab

A Persian/RTL prototype with **one authoritative state, one shared clock and three role workspaces**. This repository integrates the retail fixture planner, the supplier production loop and the delivery scheduling demo. Switching roles does not switch simulations.

- Live demo: https://javazali.github.io/gamein-unified-lab/
- Single-file offline demo: download `index.html` and open it in a desktop browser. It includes all scripts, CSS and the local font.
- Modular source, tests and documents: [`src/`](src/). `SOURCE.json` is a checksum-verified, offline recovery package for the same file tree; `restore-source.py` can restore it if required.
- Unified Persian specification: [`src/GAME-DESIGN.md`](src/GAME-DESIGN.md) and [`src/Gamein_Unified_GDD_FA.docx`](src/Gamein_Unified_GDD_FA.docx).
- Original sources: [`src/UPSTREAMS.md`](src/UPSTREAMS.md). Full feature checklist: [`src/FEATURE-COVERAGE.md`](src/FEATURE-COVERAGE.md).

## Run and verify

The root `index.html` is the runnable single-file build. The modular application lives in `src/` and is also reproducibly restored from `SOURCE.json`; no package dependencies or build step are needed to run it.

```sh
cd src
```

```sh
python3 -m http.server 4173
# Open http://localhost:4173/?qa
npm test
python3 build_demo.py
```

Node.js 20+ runs the tests. Python builds the optional single HTML file by bundling the project's ES modules, CSS and local licensed font. `?qa` uses a separate browser storage key and enables challenge bypass controls. Reset reconstructs all three roles together. Invalid saves are retained for recovery and never silently overwritten.

## Shared lifecycle

1. Retail submits a request with an exact warehouse fixture and deadline.
2. Supplier accepts only against available inventory or already scheduled production. Acceptance reserves receiving capacity and holds the buyer's goods payment in escrow; it does not create goods or supplier revenue.
3. Delivery previews a vehicle, departure, pickup, arrival, full return time, fare, operating cost and profit. Each trip handles one order with one vehicle. Overlapping vehicle reservations are rejected.
4. Booking pays the carrier's operating cost and holds freight separately. Pickup moves actual FEFO lots into transit; ownership transfers to the buyer at pickup, while internal DC movement preserves ownership and lot cost/expiry.
5. Healthy delivery puts the same lots into the selected warehouse fixture, releases the reservation and settles escrow once. Consumer deliveries consume the reserved display goods and settle the consumer payment. A failed delivery is recorded and does not mint replacement goods.
6. Retail explicitly moves stock between warehouse and display fixtures. Only display stock can serve consumer demand. Land stays fixed, storage/display/dock compete for space, and chemical/cold/frozen compatibility remains enforced.

## Shared time

One round is one simulated day (1,440 minutes). The clock starts at day 1, 08:00. Hour, next-event and end-day controls operate on every role. Truck stages use minute timestamps; production, raw procurement, R&D and construction complete at the next day boundary. Vehicle availability includes approach, loading, loaded travel, unloading, return and preparation. Midnight processes retail demand, advances the round, completes supplier projects and material receipts, expires goods and applies operating costs. All actions are applied to a clone and validated before commit.

## Scope retained

- **Retail:** 12×10 fixed land, 10 geometric fixture variants, volume and SKU allocations, genuine fixture-level inventory, bidirectional internal movement, explicit receiving reservations, editable suggested plans, bounded second tier, optional stock alerts and aggregate market research.
- **Supplier:** ten beverage SKUs, three initially unlocked, shared BOM inputs, 70-unit weighted line capacity, one-day production, formula research separate from line upgrades, two enriched branches, changing market trends, normal/urgent raw purchases with read-only previews, finite factory storage, construction, selected-site DC, obligation/expiry alerts, cash history and product COGS reports. The six original retail grocery SKUs remain available from finite NPC inventories.
- **Delivery:** individually identified vehicles, dry/cold compatibility, one-order trips, minute-based route estimates, deadhead/return costs, future reservations after the four-part challenge, atomic editing/cancellation before dispatch, first-gap and queue-tail suggestions, clickable seven-day/hourly calendar, independent 8×6 six-parcel packing challenge, paid vehicle purchases and explicit backup dispatch for overdue unassigned orders. Backup takes real travel time. The delivery workspace also includes all source market filters, independent trip inspection, road-graph tracking, demand heatmap, night mode, 7/14/30-day performance dashboards and explicit sample-history display.

## Architecture

| File | Responsibility |
|---|---|
| `integrated-engine.js` | Shared contracts, escrow, clock, supplier projects, delivery execution, consumer dispatch, atomic mutations and validation |
| `supplier-model.js` | Exact supplier demo product catalog, BOM/trend functions and delivery demo vehicle parameters |
| `engine.js` | Reused lot, payment, fixture-inventory and retail mutation primitives; legacy standalone actions are not exposed by the unified UI |
| `retail-model.js`, `retail-ui.js`, `retail-visuals.js` | Geometry, retail studio, visualized actual stock, research |
| `unified-app.js`, `delivery-ui.js`, `supplier-ui.js`, `unified.css` | Unified navigation, role workspaces, calendar, packing UI and persistence |
| `world.js`, `icons.js`, `style.css`, `retail.css` | Existing map identity and retail presentation |
| `integrated.test.js`, `presentation.test.js` | Cross-role state transitions, conservation, UI read models and road connectivity |
| `build_demo.py` | Reproducible optional single-file demo |

## Decisions and limits

The owner approved the day/minute clock, the combined 16-SKU catalog and escrow-at-acceptance / ownership-at-pickup / settlement-at-delivery. Source demo price/capacity scales are provisional and not a balanced economy. The shared product unit is an abstract carton; raw material quantities remain BOM units. Supplier shipping's old fixed 1/2-round shortcuts were replaced by the actual booked delivery route. Consumer delivery fares/costs use the original retail last-mile scale by owner decision, while wholesale freight keeps the delivery demo tariffs; see the specification for both formulas. The receiving dock reserves arrival-day slots (2 per dock row) when a trip is booked. A DC is supplier inventory; a delivery terminal is vehicle parking, not stock storage. Retail-to-retail transfer stays prohibited.

This is a single-browser review prototype, not a multiplayer backend. Real concurrent role permissions, multiplayer round submission, accounts, server persistence, full financial statements, configurable late penalties and future receivables are not represented as completed features. Feature-by-feature coverage is recorded in `FEATURE-COVERAGE.md`. The source supplier late fee is disabled by owner decision; delay is reported. Urgent procurement uses a provisional 50% premium and arrival now; normal procurement arrives next day. Scheduled repeated routes, multi-stop consolidated freight and postponable final destinations are future design proposals, not silently added mechanics. Partial acceptance, installment contracts and detailed intermediate/packaging BOMs are documented proposals without executable source-demo rules. Optional/P2 supplier features (maintenance, rework, secondary equipment market, pollution and a multi-factory network) remain backlog. Consumer demand retains the seeded retail competition and price-choice engine. Beverage demand is scaled by the supplier generation trend; online sales create actual delivery jobs and settle only at arrival.

## Review scenario

Retail → order 4 orange drinks into eq1 → Supplier → accept that request → Delivery → reserve a compatible vehicle → advance to pickup then arrival → Retail → verify warehouse receipt and move 2 units eq1→eq5 → end day → inspect consumer orders and cash ledger. Then exercise raw purchase → next day → production → next day → repeat. Also test a pending reservation against layout shrinkage, cold goods in a dry vehicle, overlapping trips, cancellation/refund, expiry and save/reload.

## Verification

44 automated tests pass. Browser review verified the shared request → supplier acceptance → vehicle booking → warehouse receipt → two-unit display transfer flow, and supplier production completion at the next day boundary. Additional tests cover reservation edits and refunds, invariant fare by required vehicle class, urgent procurement, DC site protection, previews, COGS and all map endpoints. The checks do not prove final economic balance or production multiplayer correctness.

## Reproducibility

The source verification workflow restores `SOURCE.json` to `src/`, checks every SHA-256, runs the tests, rebuilds the single-file demo and compares it byte-for-byte with the root `index.html` before committing the modular tree. It uses no package dependencies. To restore offline manually: `python3 restore-source.py --dest src`.
