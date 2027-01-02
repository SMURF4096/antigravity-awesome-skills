const tokens = (s) => new Set(s.toLowerCase().match(/[a-z0-9]+/g) || []);
const aliases = {
  next: "nextjs",
  vue: "vue",
  nuxt: "nuxt",
  express: "express",
  "@supabase/supabase-js": "supabase",
  "@angular/core": "angular",
  "@playwright/test": "playwright",
  "react-dom": "react",
  "@nestjs/core": "nestjs",
  tailwindcss: "tailwind",
  "react-native": "react-native",
};

// Do not forward file names, dependency names, project text or paths to MCP.
export function detect(name, text) {
  if (name === "package.json") {
    const pkg = JSON.parse(text);
    const names = Object.keys({
      ...pkg.dependencies,
      ...pkg.devDependencies,
      ...pkg.peerDependencies,
    });
    return [
      ...new Set(
        names
          .flatMap((key) => [
            Object.hasOwn(aliases, key) ? aliases[key] : key,
            key,
          ])
          .filter((key) => /^[a-z0-9-]+$/.test(key)),
      ),
    ];
  }
  const languages = {
    "pyproject.toml": "python",
    "requirements.txt": "python",
    "Cargo.toml": "rust",
    "go.mod": "go",
    "pom.xml": "java",
    Gemfile: "ruby",
    "composer.json": "php",
    "Package.swift": "swift",
  };
  if (!Object.hasOwn(languages, name))
    throw Error("Select a supported project manifest.");
  // Keep dependency labels, excluding XML namespaces, URLs and version markers.
  const clean = text
    .replace(/<!--[^]*?-->/g, " ")
    .replace(/(?:https?|ssh|git|file):\/\/[^\s"'<>]+/gi, " ")
    .replace(/#.*/g, " ");
  const names = name === "pom.xml"
    ? [...clean.matchAll(/<artifactId>\s*([\w.-]+)\s*<\/artifactId>/gi)].map(m => m[1]).join(" ")
    : clean.replace(/\b(?:version|dependencies|project|build|package|source|url|require|module|name|description)\b/gi, " ");
  return [languages[name], ...tokens(names)];
}

export function projectMatches(records, signals) {
  const known = new Set(records.flatMap(([, , tech]) => tech));
  const matched = [...new Set(signals.filter((t) => known.has(t)))];
  const signalsSet = new Set(matched);
  const ranked = records
    .map(([id, category, tech]) => {
      const hits = tech.filter((t) => signalsSet.has(t));
      const other = tech.filter((t) => !signalsSet.has(t));
      // Do not suggest a platform-specific guide just because it uses a shared library.
      const namedMismatch = other.some((t) =>
        ("-" + id + "-").includes("-" + t + "-"),
      );
      if (namedMismatch || other.length > hits.length + 1) return null;
      const score =
        hits.length * 8 -
        other.length * 4 +
        hits.filter((t) => id === t || id.startsWith(t + "-")).length * 12;
      return { id, category, hits, score };
    })
    .filter((r) => r?.hits.length)
    .sort((a, b) => b.score - a.score || a.id.length - b.id.length);
  // Prefer guides dedicated to a detected technology over incidental users.
  const dedicated = ranked.filter(row =>
    row.hits.some(t => ("-" + row.id + "-").includes("-" + t + "-")),
  );
  const pool = dedicated.length ? dedicated : ranked;
  // Cover distinct technologies before repeating the strongest match.
  const picks = new Set();
  for (const key of matched) {
    if ([...picks].some((row) => row.hits.includes(key))) continue;
    const row =
      pool.find(
        (r) =>
          r.hits.includes(key) && ("-" + r.id + "-").includes("-" + key + "-"),
      ) || pool.find((r) => r.hits.includes(key)) || ranked.find((r) => r.hits.includes(key));
    if (row) picks.add(row);
  }
  return { matched, rows: [...new Set([...picks, ...pool])].slice(0, 6) };
}

export function alternatives(records, source) {
  const original = records.find(([id]) => id === source);
  if (!original) return [];
  const [, category, tech] = original;
  const words = tokens(source);
  const candidates = [];
  for (const [id, group, tags] of records) {
    if (id === source) continue;
    const shared = tags.filter((tag) => tech.includes(tag));
    const overlap = [...tokens(id)].filter(
      (word) => words.has(word) && word.length > 2,
    );
    const same = group === category;
    if (!shared.length && (!same || !overlap.length)) continue;
    candidates.push({
      id,
      category: group,
      same,
      hits: [...new Set([...shared, ...overlap])],
      score: 3 * shared.length + overlap.length,
    });
  }
  candidates.sort((a, b) => b.score - a.score || a.id.length - b.id.length);
  const related = candidates.filter((r) => r.same).slice(0, 3);
  const adjacent = candidates.filter((r) => !r.same).slice(0, 3);
  return [...new Set([...related, ...adjacent, ...candidates])].slice(0, 6);
}
