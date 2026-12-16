# Personalising your Cosmology Portfolio

This guide maps the main content in `index.html` and explains how to keep the website current.

## Editing workflow
1. Open https://github.com/AstrophysicsAleesha/AstrophysicsAleesha.github.io
2. Open the file you want to change.
3. Click the pencil icon.
4. Edit the text or link.
5. Click **Commit changes**. GitHub Pages publishes the new version after its build completes.

## Your name and degree
In `index.html`, search for `Aleesha Rose Cox`, `MPhys Physics and Astrophysics`, or `final-year MPhys`. Update the page title, introduction, portrait caption and footer as needed.

## University and academic background
Search for `University of Sheffield`, `June 2027`, `2023 — 2027`, and `Foundation Year`. The current page describes the MPhys as ongoing and expected to finish in June 2027. Do not change this to a completed qualification until it has been awarded.

## Research interests
Edit the four cards in the section with `id="research"`. Current themes are:
- Dynamical dark energy and quintessence
- CMB lensing, delensing and large-scale structure
- Black holes and strong gravity
- Observational astrophysics

The black-hole card describes academic interests and advanced training; it does not claim a completed black-hole research project.

## Project titles and descriptions
Edit the cards in the section with `id="work"`. Full project pages are in the `projects/` folder:
- `dark-energy-project.html` — ongoing MPhys thesis
- `cosmology-project.html` — Gaia DR3 Cepheid analysis
- `quantum-decoherence-project.html` — quantum information laboratory project
- `xshooter-stellar-spectroscopy.html` — stellar spectroscopy
- `ngc1313-hii-project.html` — H II region in NGC 1313
- `black-hole-project.html` — black-hole interests and advanced training

Each page has sections for research question, context, methods, findings and your contribution. Keep thesis work labelled as ongoing until the dissertation is complete.

## Resource names and downloads
Edit resource cards in the section with `id="resources"`. Each row has:
- `data-type`: one of `notes`, `guides`, `methods`, or `reading` (used by the filters)
- a heading, description and status
- a file link, when a resource has been uploaded

Upload public PDFs into `assets/resources/`. Only add a download link after the file exists in that folder and is cleared for public sharing.

## Navigation labels
Edit the anchors inside `<nav class="site-nav" id="site-nav">`. The visible words can change, but preserve the corresponding `href="#section-id"` so that each link still points to the correct section.

## Contact information
The current contact block uses the email and ORCID shown on the CV. Search for `aleeshacox2003@gmail.com` and `0009-0000-8081-0449` to update them. The LinkedIn handle is plain text because the supplied CV gives the profile handle rather than a full URL; replace it with a clickable link once you confirm the exact profile URL.

## Professional portrait
Upload the portrait image as `assets/portrait.jpg`. The About section already references this path:
`<img class="portrait-image" src="assets/portrait.jpg" alt="Portrait of Aleesha Rose Cox">`

## PDF CV
Upload the public-safe CV as `assets/aleesha-cox-academic-cv.pdf`. The CV section already links to this filename. The public copy has the residential address and personal mobile number removed; the email, LinkedIn handle and ORCID remain. Do not upload the unredacted original CV unless you intentionally want those details public.

## Publications
Edit the section with `id="publications"` when a paper, preprint or proceedings contribution exists. Include the authors, full title, venue, year and DOI/arXiv link. Do not list coursework reports as peer-reviewed publications.

## Timeline
Edit the ordered list in `id="timeline"`. Add newest milestones at the top or bottom as appropriate, and label future events as upcoming until they have taken place.

## Colours and layout
Open `styles.css`. The five palette variables are at the top: `--blaze-orange`, `--berry-lipstick`, `--royal-plum`, `--midnight-violet`, and `--jungle-green`. Most content styling is in the later blocks labelled dark-first cosmology theme and expanded cosmology portfolio features.

## Scientific accuracy and permissions
The visual lab is conceptual, not a numerical simulation or a plot of measured data. Replace it with validated results only when you have the underlying analysis and appropriate attribution. Check university sharing rules, copyright, source permissions and participant confidentiality before publishing reports, scripts or notes.
