# Image Inventory

All files in `public/images/hoxair`. "Real HoxAir" = supplied by the client as actual company photography. "Stock" = Pexels stock photography, generic/illustrative only, never captioned as an actual HoxAir project.

## Real HoxAir photos

| File | Dimensions | Orientation | Subject | Quality | Best use |
|---|---|---|---|---|---|
| `hox-air-cooling-logo.jpg` | 2048x1170 | Landscape | HoxAir logo mark on dark diamond-plate background | Good | Nav wordmark reference, homepage hero background mural |
| `hoxair-hvac.jpg` | 1536x804 | Landscape | Packaged rooftop AC unit, residential roof, blue sky | Good, sharp | Services hero / cooling anchor |
| `hoxair-technician.jpg` | 791x810 | Portrait | Technician servicing a rooftop condensing unit control panel | Good | Commercial HVAC feature |
| `hvac-attic.jpg` | 2048x946 | Landscape | Air handler and ductwork in residential attic | Good | Heating & Airflow section (ductwork) |
| `hvac-hoxiar-pic.jpg` | 1084x974 | Landscape | Close detail of attic equipment and condensate lines | Good | Cooling section detail anchor |

None of these duplicate each other; each shows a distinct piece of equipment/work.

## New stock photos (Pexels, generic/illustrative)

| File | Dimensions | Orientation | Subject | Quality | Best use | Notes |
|---|---|---|---|---|---|---|
| `pexels-airamdphoto-16592625.jpg` | 2048x3072 | Portrait | Close-up of a white through-wall/window AC unit indoors | High res, soft focus edges | Not used | Generic window-unit shot, doesn't fit the rooftop/split-system equipment HoxAir services; lower priority |
| `pexels-artbovich-6316066 - Copy.jpg` | 4837x6825 | Portrait | Ductless mini-split wall unit in a modern bedroom | High res, sharp | **Mini-Split feature** | Clearest, most directly relevant stock photo available |
| `pexels-crab-lens-179881567-16145690.jpg` | 3211x4070 | Portrait | Black-and-white rooftop HVAC/ductwork equipment, industrial | High res, strong contrast | **Commercial HVAC feature (secondary)** | Monochrome industrial texture fits the technical/desert-engineering mood |
| `pexels-myatezhny39-5587818.jpg` | 3000x1989 | Landscape | European apartment courtyard, multiple mini-split condensers and ductwork on facade | High res | Not used | Non-US architecture reads as obviously not Arizona; skipped to avoid a mismatched setting |
| `pexels-paolo-rossa-1121474291-24828656.jpg` | 5184x3456 | Landscape | Single outdoor condenser unit on warm stucco wall, visible "Ballu" brand logo | High res, warm desert-like tone | Not used | Visible third-party brand name on the unit; excluded to avoid implying a manufacturer partnership |
| `pexels-paul-37978698.jpg` | 4644x6958 | Portrait | Outdoor condenser unit ("NorthAire" branded) below a boxed lifebuoy ring on a teal wall | High res | Not used | Nautical lifebuoy prop and visible brand name read as off-topic/confusing for an HVAC site |
| `pexels-pavel-danilyuk-7937300.jpg` | 6016x4016 | Landscape | Heating system manifold, pump, and thermometer gauge (Celsius) | High res, sharp macro detail | **Heating & Airflow section (secondary)** | Reads clearly as heating/plumbing equipment without a generic flame graphic |

## Duplicate-file check

All 12 files were hashed (MD5); every file is byte-distinct. `pexels-artbovich-6316066 - Copy.jpg` looks like a duplicate by filename but is not a duplicate of any other asset (the "- Copy" is leftover from how the file was saved). No source files were removed.

## Placement audit (cross-page repetition)

An earlier pass fixed same-page repeats but left every image appearing on both Home and Services (100% overlap between the two pages). This pass rebalances so each page uses a distinct, minimal subset. Current usage (excluding the Projects gallery, which intentionally shows all 7):

| Image | Pages used | Notes |
|---|---|---|
| `hoxair-hvac.jpg` (rooftopUnit) | Home (Commercial Capability), Services (hero) | 2 pages |
| `hoxair-technician.jpg` (technicianAtWork) | Home (field-work duo), Services (commercial) | 2 pages |
| `hvac-attic.jpg` (atticInstall) | Home (field-work duo), Services (airflow) | 2 pages |
| `hvac-hoxiar-pic.jpg` (atticDetail) | Services (cooling), About (near BBB/license) | 2 pages |
| `pexels-artbovich...` (miniSplit) | Services (mini-split feature), Contact (side panel) | 2 pages; Contact chosen for its extreme portrait aspect ratio |
| `pexels-crab-lens...` (rooftopMono) | Services (commercial, secondary), About (equipment strip) | 2 pages |
| `pexels-pavel-danilyuk...` (heatingGauge) | Services (heating, secondary), About (equipment strip) | 2 pages |

Removed from Home in this pass: the two ServicesOverview featured-tile images (now a text-only treatment), the Owner section image (now text-only, since its image was already duplicated with the field-work section), and the third field-work mosaic image (mosaic reduced to a 2-image duo). Removed from About: the large "story" image (rooftopUnit was already used on Home + Services) and one of the three equipment-strip thumbnails (miniSplit, to avoid tripling it up with Services + Contact).

## Usage decisions

- Services hero and the Cooling/Commercial feature sections use **real HoxAir photos only**, per the "one strong real HoxAir image" requirement.
- Stock photos are used only where a real photo isn't available for the subject (mini-split, heating equipment, monochrome rooftop texture), always captioned generically.
- Three stock photos were excluded outright due to brand visibility, mismatched setting, or low relevance (see table above).
