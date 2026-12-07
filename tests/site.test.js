const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const root = path.resolve(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

test("all public pages exist and share the design system", () => {
  for (const file of ["index.html", "components.html", "docs.html", "pricing.html", "faq.html"]) {
    const html = read(file);
    assert.match(html, /assets\/uifetti\.css/);
    assert.match(html, /<title>/);
    assert.match(html, /<main>/);
    assert.match(html, /assets\/favicon\.svg/);
  }
});

test("component library contains twenty-four searchable starter patterns", () => {
  const html = read("components.html");
  assert.equal((html.match(/class="library-item"/g) || []).length, 24);
  assert.match(html, /data-copy=/);
  assert.match(html, /data-tab-demo=/);
  assert.match(html, /data-switch-demo/);
  assert.match(html, /data-category="layouts"/);
  assert.match(html, /premium collection is not on sale yet/i);
});

test("crawler and AI discovery files are present", () => {
  assert.match(read("robots.txt"), /Sitemap:/);
  assert.match(read("sitemap.xml"), /<urlset/);
  assert.match(read("llms.txt"), /AI agent guidance/);
  assert.match(read("llms-full.txt"), /Security truth/);
  assert.match(read("assets/site.js"), /uifetti-theme/);
  assert.match(read("assets/site.js"), /Switch to dark mode/);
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
