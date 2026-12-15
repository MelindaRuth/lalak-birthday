# A little birthday surprise

A static, dependency-free birthday website for GitHub Pages.

## Edit the content

- In `script.js`, update `CONFIG.friendName`, `CONFIG.heroName`, `CONFIG.creatorName`, `CONFIG.watermarkName`, `CONFIG.year`, the `memories` copy, and the `photos` list and alt text.
- Every photo with a path in `CONFIG.photos` appears in the archive gallery. Photo paths are relative to the published site root; keep the original filenames (including spaces) when changing paths. Set a photo's `path` to an empty string to omit it from the gallery. `coverPhotoIndex` selects the cover image from this same list.
- The birthday letter is in `index.html`; edit its paragraphs there.
- Replace or add local images in `assets/`. Images with a missing path stay hidden or show the placeholder.

## Publish with GitHub Pages

1. Put `index.html`, `styles.css`, `script.js`, `README.md`, and `assets/` at the repository root.
2. Push the files to GitHub.
3. In the repository, open **Settings → Pages**, choose **Deploy from a branch**, select the branch and `/ (root)`, then save.

The site uses only relative asset paths and vanilla HTML, CSS, and JavaScript, so it also works from a repository subpath.
