const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const root = path.resolve(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

test("all public routes mount the shared React application", () => {
  for (const file of ["index.html", "components.html", "docs.html", "pricing.html", "faq.html", "privacy.html", "terms.html", "refunds.html", "license.html"]) {
    const html = read(file);
    assert.match(html, /id="root"/);
    assert.match(html, /src\/main\.jsx/);
    assert.match(html, /<title>/);
    if (file === "index.html") assert.match(html, /canonical" href="https:\/\/sxr1hxk\.github\.io\/uifetti\//);
    else assert.ok(html.includes("/uifetti/" + file), file + " canonical URL must match its route");
  }
});

test("Uifetti uses React, Three.js, motion and the current design system", () => {
  const pkg = JSON.parse(read("package.json"));
  for (const dependency of ["react", "react-dom", "three", "@react-three/fiber", "@react-three/drei", "framer-motion"]) {
    assert.ok(pkg.dependencies[dependency], dependency + " dependency is required");
  }
  assert.match(read("src/App.jsx"), /<Canvas/);
  assert.match(read("src/App.jsx"), /SceneBoundary/);
  assert.match(read("src/App.jsx"), /webglAvailable/);
  assert.match(read("src/App.jsx"), /MeshDistortMaterial/);
  assert.match(read("src/App.jsx"), /motion\./);
  assert.match(read("src/styles.css"), /DM Sans/);
  assert.match(read("src/styles.css"), /Playfair Display/);
  assert.match(read("src/styles.css"), /#0033ff/i);
  assert.match(read("src/styles.css"), /data-theme="dark"/);
  assert.match(read("src/App.jsx"), /Switch to dark theme/);
  assert.match(read("src/App.jsx"), /Design better\. Build boldly\./);
});

test("library filters, search, clipboard and sponsor action are wired", () => {
  const app = read("src/App.jsx");
  assert.match(read("src/main.jsx"), /RootErrorBoundary/);
  assert.match(read("src/main.jsx"), /Reload Uifetti/);
  assert.match(app, /setActive/);
  assert.match(app, /setQuery/);
  assert.match(app, /navigator\.clipboard/);
  assert.match(app, /github\.com\/sponsors\/sxr1hxk/);
  assert.match(app, /Support the project/);
  assert.match(app, /function PricingPage/);
  assert.match(app, /function LegalPage/);
  assert.match(app, /Premium interaction and motion pack/);
  assert.match(app, /No payment is being accepted/);
});

test("public navigation no longer links to a personal GitHub profile", () => {
  for (const file of ["index.html", "components.html", "docs.html", "pricing.html", "faq.html", "privacy.html", "terms.html", "refunds.html", "license.html"]) {
    assert.doesNotMatch(read(file), /href="https:\/\/github\.com\/sxr1hxk"/);
  }
});

test("brand assets referenced by React pages are shipped in the public build", () => {
  assert.ok(fs.existsSync(path.join(root, "public/assets/brand-mark.svg")));
  assert.ok(fs.existsSync(path.join(root, "public/assets/og-cover.svg")));
  assert.match(read("src/App.jsx"), /\.\/assets\/brand-mark\.svg/);
  assert.match(read("src/CatalogPage.jsx"), /\.\/assets\/brand-mark\.svg/);
});

test("crawler and AI discovery files are present", () => {
  assert.match(read("robots.txt"), /Sitemap:/);
  assert.match(read("sitemap.xml"), /<urlset/);
  assert.match(read("llms.txt"), /AI agent guidance/);
  assert.match(read("llms-full.txt"), /Security truth/);
});

test("starter package and CLI are present", () => {
  const pkg = JSON.parse(read("package.json"));
  assert.equal(pkg.bin.uifetti, "bin/uifetti.js");
  assert.ok(fs.existsSync(path.join(root, "packages/ui/uifetti.css")));
  assert.match(read("bin/uifetti.js"), /fs\.cpSync/);
});

test("CLI scaffolds starter files and refuses to overwrite an existing folder", () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), "uifetti-test-"));
  try {
    const first = spawnSync(process.execPath, [path.join(root, "bin/uifetti.js"), "init"], { cwd: temp, encoding: "utf8" });
    assert.equal(first.status, 0, first.stderr);
    assert.ok(fs.existsSync(path.join(temp, "uifetti", "uifetti.css")));
    const second = spawnSync(process.execPath, [path.join(root, "bin/uifetti.js"), "init"], { cwd: temp, encoding: "utf8" });
    assert.notEqual(second.status, 0);
  } finally {
    fs.rmSync(temp, { recursive: true, force: true });
  }
});

test("component atelier exposes 100 patterns and React/Vue source", () => {
  const catalog = read("src/catalog.js");
  const page = read("src/CatalogPage.jsx");
  assert.match(catalog, /export const catalog = \[/);
  assert.match(catalog, /export function componentSource/);
  assert.match(page, /setFramework\('vue'\)/);
  assert.match(page, /setFramework\('react'\)/);
  assert.match(page, /COMPONENT PATTERNS/);
  const entries = [...catalog.matchAll(/"index": (\d+)/g)].map(match => Number(match[1]));
  assert.equal(entries.length, 100);
  assert.equal(Math.max(...entries), 100);
});

test("GitHub Pages uses relative asset URLs and catalog controls have state", () => {
  assert.match(read("vite.config.js"), /base:\s*['"]\.\/['"]/);
  const vite = read("vite.config.js");
  for (const page of ["index.html", "components.html", "docs.html", "pricing.html", "faq.html", "privacy.html", "terms.html", "refunds.html", "license.html"]) assert.ok(vite.includes(page), page + " must be a build entry point");
  const app = read("src/App.jsx");
  assert.match(app, /SceneBoundary/);
  assert.match(app, /webglAvailable/);
  const catalogPage = read("src/CatalogPage.jsx");
  assert.match(catalogPage, /const \[dark,\s*setDark\]\s*=\s*useState/);
  assert.match(catalogPage, /setDark\(v\s*=>\s*!v\)/);
  assert.match(catalogPage, /const \[progress,\s*setProgress\]\s*=\s*useState/);
  assert.match(catalogPage, /setProgress\(Number\(e\.target\.value\)\)/);
  assert.match(catalogPage, /!filtered\.some\(item\s*=>\s*item\.id\s*===\s*selected\.id\)/);
  assert.match(catalogPage, /studio-toolbar/);
  assert.match(catalogPage, /event\.metaKey/);
  assert.match(catalogPage, /item\.category === 'Motion & 3D'/);
  const generator = read('src/catalog.js');
  assert.match(generator, /role=\\"switch\\"/);
  assert.match(generator, /role=\\"dialog\\"/);
  assert.match(generator, /const commands =/);
  assert.match(generator, /const steps =/);
  assert.match(generator, /const annual =/);
  assert.match(generator, /Move to next column/);
  assert.match(generator, /role=\\"tablist\\"/);
});
