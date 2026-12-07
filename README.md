# Uifetti

**A little inspiration. A lot of UI.**

Uifetti is a curated playground for frontend creators. Discover hand-picked UI components, website inspiration, animations, typography, icons, background generators, tools, and templates to help you build better websites.

## What's inside

- A responsive, editorial-style landing page with a playful premium visual identity
- Search across resource names, descriptions, categories, and tags
- Category filters for components, inspiration, animations, tools, typography, icons, backgrounds, and templates
- Featured collections to help visitors explore
- Save/favourite resources with browser local storage
- Sort resources by featured, name, or newest
- A resource submission form that prepares an email draft
- Accessible labels, keyboard-dismissable modal, reduced-motion support, and SEO/social metadata
- No build step or framework required

## Run locally

This is a static website. Open `index.html` in your browser, or run a local server:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Deploy with GitHub Pages

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select the `main` branch and `/(root)` folder.
4. Save. GitHub Pages will publish the site.

## Customizing the directory

The resource catalogue is the `resources` array near the bottom of `index.html`. Add an item with:

```js
{
  id: "unique-id",
  name: "Resource name",
  category: "Components",
  desc: "A short description.",
  url: "https://example.com/",
  tag: "React · Open source",
  tone: "lime"
}
```

Available categories: `Components`, `Inspiration`, `Animations`, `Tools`, `Typography`, `Icons`, `Backgrounds`, and `Templates`.

Available preview tones: `lime`, `orchid`, `blue`, `gold`, and `violet`.

## Brand

- **Name:** Uifetti
- **Tagline:** A little inspiration. A lot of UI.
- **Positioning:** The frontend resource playground

## License

MIT. See [LICENSE](LICENSE).
