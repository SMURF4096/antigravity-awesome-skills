import test from "node:test";
import assert from "node:assert/strict";
import { dashboardData } from "../dashboard/index.cjs";
import { library } from "../dashboard/library.mjs";
import {
  detect,
  projectMatches,
  alternatives,
} from "../dashboard/discovery.mjs";

const records = [
  ["react-patterns", "frontend", ["react"]],
  ["react-testing", "testing", ["react"]],
  ["shopify-apps", "frontend", ["react", "shopify"]],
  ["react-components", "frontend", ["react"]],
  ["python-pro", "language", ["python"]],
];

test("local detection reads dependencies and avoids unrelated platforms", () => {
  const signals = detect(
    "package.json",
    JSON.stringify({
      name: "python",
      devDependencies: { "react-dom": "latest" },
      scripts: { test: "shopify" },
    }),
  );
  const { matched, rows } = projectMatches(records, signals);
  assert.deepEqual(matched, ["react"]);
  assert.equal(rows.length, 3);
  assert.ok(!rows.some((r) => r.id === "shopify-apps"));
  assert.equal(detect("requirements.txt", "requests")[0], "python");
  assert.throws(() => detect(".env", ""));
  assert.throws(() => detect("package.json", "{"));
});
test("related skills include adjacent categories and exclude the original", () => {
  const rows = alternatives(records, "react-patterns");
  assert.ok(rows.some((r) => r.same && r.id === "react-components"));
  assert.ok(rows.some((r) => !r.same && r.id === "react-testing"));
  assert.ok(
    !rows.some((r) => r.id === "react-patterns" || r.id === "python-pro"),
  );
});
test("release view isolates the current version and endpoint, and escapes script boundaries", () => {
  const catalog = {
    version: "1.2.0",
    skills: records.map(([id, category, tags]) => ({
      id,
      category,
      tags: tags.map((t) => "tech-" + t),
    })),
  };
  const notes =
    "## [1.2.0] - Today\n\n</script>\n\n### New skills\n\n- `react-patterns` and `python-pro`\n\n### Improvements\n\n- `react-testing`\n\n## [1.1.0]\n\n### New skills\n\n- `react-components`";
  const text = dashboardData(
    catalog,
    notes,
    new Set(["react-patterns", "react-testing", "react-components"]),
  );
  assert.doesNotMatch(text, /python-pro|<\/script>/);
  assert.deepEqual(JSON.parse(text).additions, ["react-patterns"]);
  assert.deepEqual(JSON.parse(dashboardData(catalog, notes)).additions, [
    "react-patterns",
    "python-pro",
  ]);
});
test("the library merges changes from other views and survives reopening", () => {
  const store = new Map();
  const get = () => ({
    getItem: (k) => store.get(k),
    setItem: (k, v) => store.set(k, v),
  });
  const a = library(get),
    b = library(get);
  a.change((data) => data.favorites.push("python-pro"));
  b.change((data) => data.stacks.push({ name: "One", ids: ["python-pro"] }));
  const c = library(get);
  assert.deepEqual(c.data, {
    favorites: ["python-pro"],
    stacks: [{ name: "One", ids: ["python-pro"] }],
  });
});
test("blocked or malformed storage keeps edits in memory", () => {
  for (const get of [
    () => {
      throw Error();
    },
    () => ({ getItem: () => "{", setItem: () => assert.fail() }),
    () => ({
      getItem: () => null,
      setItem: () => {
        throw Error();
      },
    }),
  ]) {
    const lib = library(get);
    assert.match(
      lib.change((data) => data.favorites.push("python-pro")),
      /only in this view/,
    );
    lib.reload();
    assert.deepEqual(lib.data.favorites, ["python-pro"]);
  }
});

test("prefer dedicated guides to incidental technology matches", () => {
  const { rows } = projectMatches(
    [...records, ["unrelated-workflow", "business", ["react", "python"]]],
    ["react", "python"],
  );
  assert.ok(rows.some(row => row.id === "python-pro"));
  assert.ok(!rows.some(row => row.id === "unrelated-workflow"));
});

test("project discovery ignores Maven boilerplate and maps scoped SDKs", () => {
  const pom = '<project xmlns="http://maven.apache.org/POM/4.0.0"><artifactId>spring-core</artifactId></project>';
  assert.deepEqual(detect("pom.xml", "<arti<!-- ignored -->factId>react</artifactId>"), ["java"]);
  assert.deepEqual(detect("pom.xml", pom), ["java","spring","core"]);
  assert.deepEqual(detect("package.json", '{"dependencies":{"@supabase/supabase-js":"*"}}'), ["supabase"]);
});

test("one dedicated guide does not hide a different technology", () => {
  const { rows } = projectMatches([
    ["react-patterns", "frontend", ["react"]],
    ["tailwind-design-system", "frontend", ["tailwindcss"]],
  ], ["react", "tailwindcss"]);
  assert.deepEqual(rows.map(row => row.id), ["react-patterns", "tailwind-design-system"]);
});
