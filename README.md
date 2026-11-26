# website

Static HTML site for https://www.edge-optimal.com, published with GitHub Pages from the root of the `main` branch. Every push to `main` goes live.

The `CNAME` file sets the custom domain; keep it.

## Files
- `index.html`, `404.html`: pages
- `assets/`: stylesheet, hero graphic script (the looping animation must keep its pause button), icon

No build step and no outside libraries. Preview locally with `python3 -m http.server 8137` and open http://localhost:8137.

Target: WCAG 2.1 AA. Re-run an accessibility check after changing pages or colors.
