# ERP Atlas 2.0 — interactive SAP business campus
Developed by Pratap Yadav

## Run
Open index.html after extracting the entire folder, or use the self-contained ERP_Atlas_V2.html supplied separately. No network, dependency install or SAP access is required. For GitHub Pages, upload the folder contents at the repository root and enable Pages. SAP reference links require Internet access.

## Controls
Select a process and industry. Click rooms to navigate; double-click or press Enter on a focused room for the inspector. Touch users can use Inspect stage. The 4 tabs cover business event, data and tables, configuration/accounting, and troubleshooting. Use pan, wheel/buttons for zoom, the angle button to switch furniture projection and expand for a larger canvas. Play automatically or advance manually. Completion opens a document trail and outcome report.

## Content and limits
88 existing process journeys, 285 stages, 7 industries, 7 knowledge areas. 19 reusable scene/activity families and stage-specific variations; furniture is projected 3D vector geometry, not a WebGL game engine. Bank exchange is a separate visual annex; SAP processing stays logical. Industry examples are synthetic and do not imply industry-specific customizing. All stage technical notes are educational, with topic-level SAP sources; the core O2C, P2P, FI, CO, RAR, migration and Activate concepts were checked against official SAP learning/help pages. This is not a release-by-release certification, and the stage catalog is not exhaustive across all SAP variants. Table/field names are examples for supported on-premise/private edition systems; verify in the relevant release and use released APIs/CDS where required. Configuration/accounting guidance is partly rule-based and must be validated before production use. No live SAP data.

## Source files
index.html, style.css, catalog.js (process dataset), app.js (navigation/playback), workplace.js (cutaway scene renderer), knowledge.js (technical reference/configuration), upgrade.js (inspector/UI integration).
