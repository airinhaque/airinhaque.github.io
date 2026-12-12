# Engineering portfolio

A static site for GitHub Pages: `index.html`, `style.css`, `script.js` and `images/`.

## Still to fill in
- Your capstone: fill in `projects/capstone.html` and its summary on the home page.
- Pink highlighted text on the page is a placeholder. In index.html search for `todo` to find each one.
- Dashed boxes are photo slots. Save the photo in `images/` with the file name shown in the box
  (for example `images/cad-1.jpg`), then ask Claude to update the page, or swap the placeholder
  `<figure class="slot">` for a normal photo figure copied from another section.

## How the site is organised
- `index.html`: the home page. One long page: intro, Projects, Academics, CAD, Art, Contact.
  The links in the header jump to each section.
- `projects/`: one page per project, with the full story, every photo, what you learned,
  files and resources, and a project log.
- `academics/`: one blog-style page per place (New York, Berlin, Nepal, Jordan).
- `cad.html` and `cad-designs.js`: the full CAD gallery.
- `images/`: all photos. Every page uses this one folder.

## Adding to a project log
Open the project's page, for example `projects/alepha.html`, and search for `TO ADD AN ENTRY`.
Copy the `<article class="log-entry">` block, paste it at the top of the log,
and change the date and text. Commit and push, and it's live.

## Adding CAD designs
1. Save the image in `images/cad/`, for example `images/cad/drone-frame.jpg`.
2. Open `cad-designs.js` and add a line:
   `{ file: "drone-frame.jpg", title: "Drone frame", tools: "SolidWorks", category: "Aerospace" },`
3. Delete the placeholder lines you don't need. The first six designs also show on the home page.

## Writing the Academics pages
Open a page in `academics/`, replace the pink placeholder text with your own writing
(add more `<p>` paragraphs if you like), and save photos in `images/academics/` with the names
shown in the dashed boxes.

## Publish on GitHub Pages
1. Create a public repository named `your-username.github.io`.
2. Upload everything in this folder (including the `images` folder) to the root of the repository.
3. Go to Settings → Pages, set Source to "Deploy from a branch", choose `main` and `/ (root)`, then save.
4. Your site will be live at `https://your-username.github.io` within a few minutes.

## Adding a project
Copy one `<article class="project">…</article>` block in index.html, change the text,
and put the new photos in `images/`. Photos around 1400px wide keep the page fast.
