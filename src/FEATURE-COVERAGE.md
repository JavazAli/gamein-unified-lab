# Integration coverage

Baseline: the attached delivery demo and feature PDF, supplier repository/demo and the attached supplier documents, and the latest retail repository. This map distinguishes runnable prototype behavior from design proposals. All three roles use the same contracts, lots, escrow ledger and clock.

| Delivery requirement | Unified implementation / review path |
|---|---|
| Confirmed trade becomes a delivery request | Supplier → accept a real retail request → Delivery → market |
| Product, volume, fare, required vehicle, route and availability filters | Delivery → market → filters; accepted requests only |
| Independent vehicle ID, terminal, capacity, speed and five lifecycle statuses | Fleet and My trips; return/preparation remains busy |
| Free/busy counts, remaining vehicles and full cost/cash preview | Select a job → trip preview; invalid confirmation disabled |
| Loaded, empty approach and return costs | Shared route quote; fare fixed by the order's required class, not chosen class |
| Deadline validation and backup dispatch | Invalid late booking rejected; overdue unassigned contracts get real timed backup, subject to goods/funds |
| Seven days, manual day/time, busy-vehicle future booking | Calendar → day → empty hour or vehicle row; planning license required |
| First free gap and append at end of queue | Trip preview → first gap / queue tail |
| Edit / cancel before dispatch, refunds, no overlap | Calendar/My trips → reservation; edit applies atomically |
| Independent truck packing and planning missions | Challenges; no free truck, no progress for backup deliveries |
| Moving vehicle, road route, origin/destination, per-neighborhood jobs | Map → click trip / heat circle; same road graph used for previews and movement |
| Zoom, pan, night and demand heatmap | Map controls; three existing retail neighborhoods retained |
| Revenue, operating cost, margin, volume, successful trips | Reports → real delivered journeys |
| 7/14/30 days, trend chart, product and route breakdown | Report filters and grouped table |
| Clearly separated statistical sample | Explicit sample-history toggle; never changes cash, inventory or challenges |
| Independent Skip, Skip all and pre-test restoration | `?qa` → challenges; pre-Skip snapshot survives reload; restore resets all roles to the snapshot |
| Time pause, next event, reset | Shared footer and save menu; normal game and QA saves remain separate |

| Supplier requirement / source demo feature | Unified implementation / status |
|---|---|
| Ten demo beverage SKUs, three initially unlocked | Production / research; exact demo names, BOMs, trends and formulas |
| Raw materials, normal purchase, arrival and capacity | Raw market; incoming goods occupy reserved space |
| Immediate procurement mentioned in the document | Added; immediate availability with explicitly provisional 50% premium |
| Product, quantity, line, BOM deficit, material/capacity/cash validation | Production; read-only preview and final action share validation |
| Fill raw basket from selected production deficit | Production → fill raw shortage; incoming raw deducted from shortage |
| Produce for stock without an order | Production jobs consume real inputs and finish next day |
| Separate formula research and equipment upgrades | Research and assets; independent costs and one-day projects |
| Branches, prerequisites, remaining cash and completion date | Research / project confirmation / catalog |
| Finite factory storage, expansions, land and new lines | Assets; source demo numerical values retained |
| Optional DC, location and actual factory→DC transfer | Choose a free map site; site is reserved during construction; same real delivery workflow |
| Direct factory or DC supply to retail | Retail supply source selection; DC goods unavailable until received |
| Real requests, accept/reject, reserves and feasibility preview | Supplier contracts; two opening rival requests belong to actual stores, with bounded receiving space |
| Nearby expiry, missing stock and threatened deadlines | Supplier map/inventory warnings; two-day market lookahead |
| Available / reserved / production / transit inventory | Inventory status table and actual lot records |
| COGS separate from buyer acquisition cost | Shared contract accounting; supplier product gross margin report |
| Cash history, sales, costs, capacity and expiry reports | Supplier financial workspace; actual ledger and movement records |
| Guided four-step transition quest / asset inspector | Supplier map tasks; factory/inventory/assets workspaces are directly accessible |
| Shared time, persistence, reset and role visibility | One browser state, import/export, preserved invalid saves |
| Basic organizer monitoring | Demo control workspace: wallets, assets, obligations, delivery state and session UI errors |
| Late fee in old standalone supplier demo | Removed by explicit owner decision: delay is recorded, no penalty deducted |

## Adaptations required by the merge

- Retail's established multi-SKU fixture inventory takes precedence over the delivery demo's placeholder single-product store and its level locks. Retail-to-retail transfer remains disabled.
- Supplier and delivery demo grocery labels are mapped into the approved six-grocery plus ten-beverage catalog. Source documents' alternative proposed beverage family is retained as an unresolved catalog proposal, not substituted for the executable demo.
- Supplier's fixed one/two-round shipping shortcut is replaced by actual delivery travel. DC stock does not teleport and the fleet terminal does not store goods.
- Rival stores replenish display from their real warehouse lots before daily consumer demand; no extra goods are created. Synthetic delivery job waves are replaced by real shared retail, rival and consumer orders. Refresh cannot mint goods. Statistical sample history is view-only.
- Source time offsets and supplier day-12 display cap are removed in favor of the approved shared clock.
- Consumer delivery uses the retail-scale last-mile tariff by owner decision; wholesale delivery retains its original fixed-class fare and operating tariffs.
- Trade funds use the approved escrow model. Rejected mutations apply no partial changes.

## Proposals and production infrastructure

P2 supplier mechanics (maintenance, breakdowns/rework, used equipment, pollution and multi-factory networks) remain documented design backlog by owner instruction. Partial acceptance, long-term installment contracts, separate intermediate flavor production and detailed packaging inputs require rules/parameters absent from the executable supplier demo; they remain explicitly identified design work. A real event deployment additionally needs team authentication, a server, concurrent action authorization, shared round deadlines, material allocation policy and economic balancing. The local organizer view does not implement that server infrastructure.
