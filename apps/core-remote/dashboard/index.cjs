// Bundle only public metadata belonging to the endpoint's verified catalog.
function dashboardData(catalog, changelog, enabled) {
  const section = changelog
    .split(/^## \[/m)
    .find((s) => s.startsWith(catalog.version + "]"));
  const [heading, summary] = section?.trim().split(/\r?\n\s*\r?\n/) || [];
  const added =
    section?.split(/^### New skills\s*$/m)[1]?.split(/^### /m)[0] || "";
  const records = catalog.skills
    .filter((s) => !enabled || enabled.has(s.id))
    .map((s) => [
      s.id,
      s.category,
      s.tags.filter((t) => t.startsWith("tech-")).map((t) => t.slice(5)),
    ]);
  const ids = new Set(records.map(([id]) => id));
  const additions = [
    ...new Set(
      [...added.matchAll(/`([a-z0-9._-]+)`/g)]
        .map((m) => m[1])
        .filter((id) => ids.has(id)),
    ),
  ];
  // Data goes into an inert script element. Never let a field terminate it.
  return JSON.stringify({
    version: catalog.version,
    heading: heading?.split(" - ").slice(1).join(" · "),
    summary: summary?.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"),
    additions,
    records,
  }).replaceAll("<", "\\u003c");
}
module.exports = { dashboardData };
