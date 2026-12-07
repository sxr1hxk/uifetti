const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

test("all public pages exist and share the design system", () => {
  for (const file of ["index.html", "components.html", "docs.html", "pricing.html", "faq.html"]) {
    const html = read(file);
    assert.match(html, /assets\/uifetti\.css/);
    assert.match(html, /<title>/);
    assert.match(html, /<main>/);
  }
});

test("component library contains twelve named starter patterns", () => {
  const html = read("components.html");
  const count = (html.match(/class="library-item"/g) || []).length;
  assert.equal(count, 12);
  assert.match(html, /data-copy=/);
  assert.match(html, /category-tab/);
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
