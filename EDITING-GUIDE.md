# Personalising your Cosmology Portfolio

Your website is a static GitHub Pages site. Edit files in this repository; each commit to the main branch triggers a new published version.

## Quick editing workflow
1. Open https://github.com/AstrophysicsAleesha/AstrophysicsAleesha.github.io
2. Select the file below.
3. Click the pencil icon to edit.
4. Make your changes and click Commit changes.
5. Refresh https://astrophysicsaleesha.github.io after Pages has rebuilt.

## Where to change each detail

### Your name and degree
Open index.html and use Ctrl+F / Cmd+F to search for:
- [Your name] — page title, homepage introduction, portrait caption, CV contact card and footer.
- [degree / year] — homepage introduction.
- [Degree title] — CV Education section.
- [Your academic title] — portrait caption.
Replace the square-bracket text with your actual details. Update each occurrence where it appears.

### University and academic background
In index.html, search for:
- [University] — homepage and academic profile.
- [Course / Department] — hero metadata.
- [Department / School], [Start year – expected / completion year] — timeline and CV.
- [Previous education / qualification] — timeline.
Put newest education first in the timeline.

### Research interests
In index.html, find the section headed Research interests (id=research). Edit the three cards:
- Dark energy & expansion
- Black holes & gravity
- Cosmic structure
Replace the descriptive square-bracket text with your specific questions, models, methods and topics. Also update the three items under CURRENT RESEARCH INTERESTS in the About section.

### Project titles and descriptions
In index.html, find Selected projects (id=work). Edit each card's:
- [Your black-hole project title]
- [Your dark-energy project title]
- [Your cosmology project title]
- [YEAR], [Project type], [Module / context], method and skill tags, and short summary.
The View project page links point to separate pages in projects/.

To edit a full project page, open:
- projects/black-hole-project.html
- projects/dark-energy-project.html
- projects/cosmology-project.html

Each page has placeholders for research question, background, methods, findings, your contribution and project files. Replace placeholders with accurate information.

### Resource names
In index.html, find Study resources (id=resources). Each resource is an element with class resource-card. Change its heading, description, category, year and file link. Keep data-type set to one of: notes, guides, methods, or reading, so the filters work.
Upload PDFs into assets/resources/ and link them with a relative path, for example:
<a href="assets/resources/your-file.pdf">Download PDF</a>

### Navigation labels
In index.html, edit the links inside the nav element with id=site-nav. Change the visible words in each anchor. Keep the href value pointing to the matching section id (the part after #), otherwise the link will not work.

### Contact information
In index.html, find the Professional contact block inside id=cv and the final section id=contact. Replace:
- [Your professional email]
- [your.professional.email@example.com]
- [LinkedIn / ORCID / Google Scholar]
Only publish contact details you are comfortable making public. For a clickable email address, use:
<a href="mailto:name@example.com">name@example.com</a>

## Portrait
Upload a professional image named portrait.jpg into assets/. Then, in index.html, find the element with class portrait-placeholder and replace it with:
<img class="portrait-image" src="assets/portrait.jpg" alt="Portrait of [Your name]">

## Publications
In index.html, find id=publications. Replace publication placeholders with real, verifiable citation details. Label peer-reviewed papers, preprints, conference contributions and dissertations accurately.

## Academic timeline
In index.html, find id=timeline. Replace each date, title, institution and description. Add or remove li entries as your academic journey grows.

## Interactive CV
In index.html, find id=cv. Each expandable CV item is a details element. Edit the text inside its cv-detail div. Use Print / Save CV as PDF on the website to print only the CV section; choose Save as PDF in the print dialogue.

## Change colours and layout
Open styles.css. The five palette variables are at the top: --blaze-orange, --berry-lipstick, --royal-plum, --midnight-violet and --jungle-green. The black-first layout and component styles are in the later sections labelled Dark-first cosmology theme and Expanded cosmology portfolio features.

## Scientific accuracy and permissions
The built-in research visual lab is explicitly conceptual, not numerical data or a physical simulation. Replace it with validated figures or simulations only when you have the data, method and attribution. Before publishing assignments, notes or research, check university sharing rules, copyright, co-author permissions and participant confidentiality.
