# SIDS E-Testing — Saint Lucia Partner Pilot

A standalone road-safety and driver-education demonstration from OECS Trading. Open `index.html` directly in a browser or serve the repository root as a static site. The street-map embeds need internet access.

## Checkout and backend demonstration

Open `index.html#checkout` for a practice pass, refresher course or fleet seats. Simulation buttons show payment success, decline, cancellation, duplicate provider delivery and refund. A completed sample order grants access to the selected practice or fleet enrolment. Refunds revoke its demo access and any allocated seats. The **Backend demonstration** at `index.html#backend` shows the intended role-scoped workspaces, ledger and disconnected submission retry. No live orders, credentials or card information are collected.

## Welcome chooser

Opening the site with no section selected shows **Where would you like to go?** Choose one of ten audience destinations, or use optional browser voice recognition where available. **Choose destination** in the header brings the menu back. Direct links to an exercise or workspace open that section. The demo remembers the most recently selected audience on the device and offers a return shortcut.

The **Prompts 1–30 coverage** screen links to each prototype workflow and names the production integration or review that remains.

## Visual simulation gallery

Open `index.html#visuals` for four interactive exercises: a crossing obscured by a minibus, a wet bend, a night-time roadside hazard, and a phone notification near a crossing. Choose a response, read the feedback, then select **Drive this scene** to start the corresponding route segment. Wet weather changes the demonstration braking response, and the simulator animates a pedestrian and oncoming traffic. The crossing illustration is embedded in the HTML for use without an asset download. The illustrations, route geometry and physics are instructional approximations.

## Start with the partner demonstration

Open `index.html#showcase` to find the main walkthroughs. The Safety Lab covers vehicle checks, driver-assistance limits, paired driving runs, passenger role-play and a downloadable low-data sample pack. The development plan includes theory topic results and two retention exercises. School staff can issue a fictional single-use voucher and redeem it from the development plan. Campaign reports export aggregate local counts. The operations centre exercises fallback and retry behaviour without contacting a production service.

## Try the pilot

- **Learner Drivers** → take the free theory practice test, review explanations, and retry missed questions.
- **Saint Lucia road atlas** → explore Union and Castries, Millennium Highway and Cul de Sac, or Vieux Fort. Open the street map or drive the related illustrative training course.
- **Driving Schools & Instructors** → view the sample roster, assign a lesson, record an observation, and check completion.
- **Fleet & Professional Drivers** → assign a course, run it, and test seat pricing and a fictional order.
- **Insurance Companies / Road Safety Organisations** → create sample campaigns and launch challenges. **Transport Ministries** can submit hazard drafts for demo review. **Courts & Probation** can test synthetic referral records, and **Platform Administration** contains recovery drills and all 30 prompt links.
- **Voice & settings** → choose the Saint Lucia, Caribbean reef, rainforest, or high-contrast theme.
- **Demo data & reset** → reload samples, clear local records, or download the clean configuration manifest for Lovable.

The road atlas embeds three Saint Lucia driving alignments derived from OpenStreetMap via OSRM. It highlights a short playable portion of each route and shows the full route with a linked directions option. Select **Load street map** to view the route on the interactive basemap. The same polylines can be inspected without the basemap, and the simulator includes a route position marker. Mapped road alignment shapes the playable segment. Geometry is simplified for the renderer and hazards, traffic, gradients and scenery are simulated. The routes are training selections only. Consult the Transport Division link for appointment and exam information.

Road geometry and street names © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), routed with [OSRM](https://project-osrm.org/). Workspaces and transactions are fictional and browser-local. The prototype does not connect to live partner, payment, court, or AI systems. Use only fictional names and references.

## Updates

`index.html` is the canonical build and includes the interface, sample data, and simulator. Run `node test-demo.cjs` before publishing revisions. The checks cover application logic with browser stubs. Use real mobile browser testing for controls, rendering, speech, and external map availability.

For GitHub Pages, configure Settings → Pages → Deploy from a branch, then select `main` and `/ (root)`. Future commits to that source update the partner demo.
