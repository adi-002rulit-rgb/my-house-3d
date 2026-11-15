# ADKH House — measurement review stage (16 Nov 2026)

## Completed safely on GitHub feature branch
Branch: `feature/house-measurement-review-2026-11-16`
Files: `measurement-review.js` (new), `index.html` (one script tag)

### User-visible change
- "◫ Замеры" in the main client tour navigation.
- Premium dark measurement-review dialog, responsive to mobile layout.
- 13 measurements prioritized as P0/P1/P2, each with existing concept value and what must be measured.
- Mark "reviewed" per item; stored only on this browser; does **not** mean the physical dimension is verified.
- Filter critical / important / other / not-reviewed and copy field checklist.
- Escape and backdrop close, basic keyboard tab confinement, focus return.

### Data grounding
Values come from the project `MEASUREMENTS.md` and `QA_REPORT.md` in this repository. They are NOT confirmed as-built measurements. Especially third stair flight: the current 3D-concept estimate of about 25.97 cm per riser is not a buildable specification.
Do not change geometry from photographs without verified dimensions. No automatic staircase redesign was performed.

### Safety and non-regression
- Original source in main untouched. No changes to scene geometry, material selections, camera motion, furniture, storage of design A/B, or client tour.
- Existing `index.html` 3D scene remains its source, with one additional defer-loaded client-side script.
- Panel does not access production services or request permission.
- No desktop/browser visual or performance testing completed (user's computer was offline).
- No automated JavaScript test run against this branch. Before merging to main:
  1. Verify JS syntax and open local copy with WebGL on desktop and iPhone.
  2. Open/close panel, press Escape, check keyboard navigation and mobile layout.
  3. Filter and mark reviewed, reload and confirm persistence.
  4. Test copy-to-clipboard over HTTPS; handle clipboard restriction over file://.
  5. Verify showroom, guided mode, edit mode, camera, materials, and scene FPS unchanged.

### Next architectural work
P0: obtain real staircase profile + floor-to-floor height; check third flight against structural slab and wall/door clearances.
P1: camera-based comparison of staircase hall with the user's latest actual photograph and on-site dimensions.
P1: confirm kitchen window 3.0 m, two hall windows 2.3 m, door openings and basement clearance.
P2: final furniture and PBR polish only after building geometry sign-off.
