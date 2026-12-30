<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project context: PetaGuncang / Garudafood IDEAVerse 2027

Read `README.md` before making product, data, or model changes. The active project is **Category 3: Middle-Mile Transportation Optimization**. The project name does not describe the current scope: do not revert to vibration/road-roughness monitoring or packaging recommendations. The problem is to plan factory-to-distributor shipments in Java and Sumatra by selecting feasible routes, transport modes, hubs, load allocations, fleet, frequencies, and schedules.

The objective is to minimize **generalized logistics cost** (transport + transfer + storage + value of goods in transit + expected risk) while meeting demand and service/capacity constraints. Treat Java–Sumatra ferry crossings as separate segments. A rail, sea, multimodal, hub, or other service is eligible only when its availability, capacity, schedule, and tariff are evidenced. The model must explicitly identify an infeasible case instead of returning a recommendation that violates constraints.

### Instructions for coding agents

- Start by stating the task's connection to the Category 3 objective; check relevant app pages, shared data, and this brief before editing.
- Label every app fixture and computed result as **demo/illustrative** unless the underlying approved source is present. Never portray invented values as competition data, measured results, validated tariffs, or savings.
- Keep actual data, assumptions, and placeholders separate. Never guess missing service/capacity/tariff inputs into feasibility; expose missing evidence or reject the alternative.
- Preserve demand fulfillment and verify modeled capacity, service windows, travel/transfer time, and crossing segments. If no alternative satisfies constraints, surface infeasibility.
- Make the map/network influence route or mode comparisons; do not present decorative geographic visuals as analysis.
- Keep recommendations understandable to a non-programmer: explain objective, assumptions, constraints, feasibility status, and why an option is selected or excluded.
- Do not add forecasting, GPS/telematics, machine learning, or other out-of-scope features without an explicit project need.
- Treat competition data and briefing/clinic materials as confidential. Do not copy real data, company figures, personal data, or secrets into source control, public docs, logs, screenshots, or sample fixtures.
- Append a truthful entry to `WORK_LOG.md` for each work session. Do not mark roadmap items complete without evidence and reproducible validation.

The competition brief's Category 3 section (Middle-Mile Transportation Optimization) is the domain reference; `README.md` summarizes its scope and implementation constraints for contributors and agents.
