import { mkdirSync } from 'node:fs';

// Everything a project's updater needs beyond the component files, published with the
// registry so that one deploy ships components, package versions and skills together.
const pkg = await Bun.file('package.json').json();
const skills: Record<string, string> = {};
for (const path of [...new Bun.Glob('**/*').scanSync({ cwd: 'skills/neo-retro' })].sort()) {
  skills[path] = await Bun.file(`skills/neo-retro/${path}`).text();
}

// Where each registry file lands in a project, so the updater can tell which ones were removed.
const registry = await Bun.file('registry.json').json();
const files: string[] = registry.items
  .flatMap((item: { files: { path: string }[] }) => item.files)
  .map((file: { path: string }) =>
    file.path
      .replace(/^src\/lib\/registry\/(ui|blocks)\//, (_, kind) => `src/lib/components/${kind === 'ui' ? 'ui/' : ''}`)
      .replace(/^src\/lib\/registry\/hooks\//, 'src/lib/hooks/')
      .replace(/^src\/lib\/registry\/lib\//, 'src/lib/'),
  )
  .sort();

// Also published as a plain file, for projects that have no updater yet.
const updater = await Bun.file('scripts/update-neo-retro.ts').text();

mkdirSync('static/r', { recursive: true });
await Bun.write('static/r/update-neo-retro.ts', updater);
await Bun.write(
  'static/r/sync.json',
  `${JSON.stringify({ shadcnVersion: '1.8.2', dependencies: { ...pkg.dependencies, ...pkg.devDependencies }, files, skills, updater }, null, '\t')}\n`,
);
