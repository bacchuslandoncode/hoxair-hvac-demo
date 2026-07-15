# HoxAir Research Record

Research conducted 2026-07-15 for the HoxAir Heating & Cooling concept website. This file documents the source and confidence level of every factual claim added to the site. Facts are summarized in original language; no social posts, reviews, or directory copy are reproduced verbatim.

## Verified facts used on the site

| Fact | Source | URL | Accessed | First/Third-party | Used on |
|---|---|---|---|---|---|
| 25 years of industry experience in service and installation, residential and commercial | Facebook Page "Intro" and Instagram bio (near-identical wording on both) | facebook.com/HoxAir, instagram.com/hoxair | 2026-07-15 | First-party (two independent official channels agree) | Hero, About, Trust rail |
| Licensed, bonded, and insured (self-reported) | Facebook Page "Intro" and Instagram bio | facebook.com/HoxAir, instagram.com/hoxair | 2026-07-15 | First-party, self-reported | About page (labeled as HoxAir's own statement, not independently verified) |
| ROC 354087 | Facebook Page "Intro" | facebook.com/HoxAir | 2026-07-15 | First-party | Footer, About, Contact |
| BBB Accredited Business since 9/24/2024 | BBB Business Profile | bbb.org/us/az/phoenix/profile/air-conditioning-contractor/hoxair-heating-cooling-1126-1000133140 | 2026-07-15 | Third-party (authoritative) | Trust rail, About, Contact |
| BBB rating: A | BBB Business Profile | same as above | 2026-07-15 | Third-party (authoritative) | Trust rail, About, Contact |
| Business established July 30, 2024, LLC entity | BBB Business Profile | same as above | 2026-07-15 | Third-party (authoritative) | About, Trust rail |
| Jason Hoxie, Owner Member | BBB Business Profile | same as above | 2026-07-15 | Third-party (authoritative) | About, Footer |
| Phoenix, AZ 85053 (city/zip only, no street address) | BBB Business Profile and Facebook "About" contact info | same as above; facebook.com/HoxAir/about | 2026-07-15 | First and third-party agree | Footer, Contact, About |
| Service area named as "Valleywide" | BBB Business Profile | same as above | 2026-07-15 | Third-party | Hero, Trust rail, Valleywide section |
| Specific service-area cities: Ahwatukee/Phoenix, Sun City, Surprise, Mesa, Tempe, Scottsdale, Phoenix, Buckeye, Gilbert, Avondale | Facebook Page "About > Service area" field | facebook.com/HoxAir/about | 2026-07-15 | First-party | Valleywide section |
| Category: Heating, Ventilating & Air Conditioning Service; residential and commercial HVAC; air conditioning parts | BBB Business Profile and Facebook Page category | same as above | 2026-07-15 | First and third-party agree | Services page |

## Rejected or excluded as unverified

| Item | Reason rejected |
|---|---|
| Exact business hours | Facebook's own "Hours" panel is present but the expanded times are gated behind a login wall; a secondary AI search summary claimed "Monday-Friday 7:00am-5:00pm" but this could not be independently confirmed from the primary source, and conflicts with the task brief's own note of possible "Monday through Saturday" wording. Not published. `hoursVerified: false`. |
| Review count / "100% recommend (13 Reviews)" | Real and visible on Facebook, but review totals are explicitly excluded from site content per project rules (would also go stale quickly). Documented here only, not published on the site. |
| Individual project photo details, brand names, or customer/location call-outs from social posts | Facebook photo albums and Instagram post grid are gated behind login; no post-level project detail could be independently reviewed this session beyond the bio text already captured above. |
| ROC license active/current status | Arizona ROC contractor-search portal (azroc.my.site.com) renders its search form inside a Salesforce Lightning component that could not be queried or submitted programmatically this session, and no cached/indexed record of license 354087 surfaced in search. **Not verified.** `rocVerified: false`. `VERIFY_AZ_ROC_BEFORE_OUTREACH` comment preserved in source. |
| Street address | Available in third-party business-filing directories but intentionally excluded per project rules (city/zip only). |
| Manufactured-home HVAC as an explicitly confirmed service line | Not seen verbatim in the accessible (non-gated) Facebook/Instagram bio text during this session. Retained on the site as pre-existing scope from the original project brief, not newly confirmed by this research pass. `manufacturedHomeVerified: false`. |
| Reviews, star ratings, awards, financing, guarantees, warranties, manufacturer partnerships, emergency/24-hour service, specific response times | Not found in any accessible first-party source; not added. |

## Notes

- "25 years of experience" describes Jason Hoxie's HVAC industry background, not the age of the LLC. The company itself was established July 30, 2024. The site is written to keep these two facts clearly separate (see `business.js`: `experienceYears` vs `foundedYear`/`foundedDate`).
- Facebook and Instagram post-level content beyond the bio/About/Contact panels could not be reviewed because Meta gates full post history, photo albums, and Reels detail behind a login wall for unauthenticated visitors. If deeper project-photo captioning is needed later, someone with an authenticated Facebook/Instagram session would need to pull specific post URLs.
