# PetaGuncang — Middle-Mile Decision Support

## Project brief — read before contributing

PetaGuncang is a digital prototype for **Category 3: Middle-Mile Transportation Optimization** in Garudafood IDEAVerse 2027. Despite the project name, the current competition scope is not vibration monitoring, road roughness measurement, or packaging design. It is the planning of product shipments from factory to distributor across Java and Sumatra.

**Goal:** help a human planner compare feasible routes, transport modes, available consolidation hubs, load allocations, fleet, frequencies, and schedules, then choose a plan that minimizes **generalized logistics cost** while preserving demand fulfillment and reliable service.

The generalized cost must account for **transport + transfer + storage + value of goods in transit + expected risk**. A lower freight rate alone is not necessarily a lower total logistics cost.

### Category 3 scope and decision rules

- Analyze historical shipments and build an Origin–Destination (OD) matrix.
- Represent the network geospatially: roads, terminals, hubs, and crossings, with distance, travel time, and access constraints. Map/network information must materially inform the solution.
- Compare direct delivery, available consolidation facilities, road and ferry segments, and only those rail/sea/multimodal services whose availability, capacity, schedule, and tariff can be evidenced.
- Optimize route, mode, hub, load allocation, fleet, frequency, and departure schedule; test scenarios and sensitivity.
- Treat the Java–Sumatra crossing as a separate travel segment with its own time and cost.
- Preserve all demand and operational constraints. If no valid plan exists, return **infeasible**—never fabricate a feasible-looking recommendation.
- Report at least three scenarios against the existing operation using the same period and demand basis. Core KPIs: generalized logistics cost, demand fulfillment, on-time delivery, end-to-end lead time, transportation cost per unit, capacity utilization, trips/fleet/frequency, distance, and empty running.
- Deliver a repeatable, transparent decision-support prototype that a user without programming experience can operate.

Demand forecasting, GPS/telematics, machine learning, and a web application are **not competition requirements**. Avoid adding them unless a demonstrated need arises and the scope is approved.

### Data and integrity

All figures currently in the application are **invented demonstration placeholders**; they are not Garudafood data, measured results, validated tariffs, or improvement claims. Do not treat demo values as operational advice. Clearly distinguish actual data, assumptions, and demo values; document the basis for assumptions and make outputs reproducible.

Competition datasets, briefing materials, and clinic materials are confidential: use them only for the competition. Never commit or publish those materials or actual company figures in this public repository. Keep any approved real input outside version control and follow the competition's confidentiality terms. Do not add a route or mode to the feasible set without evidence for its service, capacity, schedule, and tariff.

## Prototype status

The dashboard currently demonstrates the Category 3 workflow with fictional OD lanes, cost components, fleet, and scenario values. It is an explanatory UI, not yet an optimization solver or a production decision system. No actual Garudafood shipment dataset or validated network/service data is included. Do not claim cost savings, service improvements, or operational readiness from these placeholder figures.

The navigation is organized around the planning workflow:

| Page | Purpose |
|---|---|
| Ringkasan keputusan | Explain project goal, show the demo network and generalized-cost breakdown |
| Jaringan & OD | Browse illustrative OD lanes and network segments |
| Armada & jadwal | Review capacity, allocation, trips, and schedule data needed |
| Alternatif & biaya | Compare alternatives and show feasibility evidence gaps |
| KPI & skenario | Compare three illustrative scenarios and export demo KPI data |
| Model & asumsi | Explain objective, constraints, data integrity, and infeasibility behavior |

## Development roadmap

1. **Confirm competition data and rules:** record approved data sources, definitions, period, demand basis, service constraints, and confidentiality handling.
2. **Build and validate the network/OD model:** clean shipment history, create OD matrix, represent roads, hubs, terminals, and crossings, and verify distance/time/access inputs.
3. **Establish the existing-operation baseline:** compute the required KPIs on an explicitly documented period and demand basis.
4. **Model feasible alternatives and generalized cost:** document each component, service evidence, capacity, schedule, assumptions, and infeasibility behavior.
5. **Optimize and test scenarios:** determine route, mode, hubs, allocation, fleet, frequency, and schedule; validate all constraints and run sensitivity analysis.
6. **Deliver decision support and pilot plan:** make the model repeatable for non-programmers, compare at least three scenarios, document business impact, limitations, risks, and a measurable pilot.

Each milestone is complete only when its input sources, assumptions, output, and validation are documented. A polished map or demo UI alone does not count as a validated optimization result.

## Run locally

Requirements: Node.js 20.9 or newer and npm.

```bash
git clone https://github.com/damargamerpro/PetaGuncang.git
cd PetaGuncang
npm ci
npm run dev
```

Open <http://localhost:3000>. Checks:

```bash
npm run lint
npm run build
```

## Working agreement




- Read this project brief and `AGENTS.md` before changing the product or its data.
- For any proposed result, state what is actual, assumed, or illustrative and identify its source.
- Do not silently substitute missing inputs with favorable defaults. Flag missing evidence, reject invalid alternatives, or report infeasible.
- Keep calculation outputs traceable to inputs and assumptions; preserve a reproducible path to rerun them.
- Follow `CONTRIBUTING.md` and append work, checks, errors, and blockers to `WORK_LOG.md`.
