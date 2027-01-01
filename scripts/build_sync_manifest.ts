import { mkdirSync } from 'node:fs';

// Everything a project's updater needs beyond the component files, published with the
// registry so that one deploy ships components, package versions and skills together.
const pkg = await Bun.file('package.json').json();
const skills: Record<string, string> = {};
for (const path of [...new Bun.Glob('**/*').scanSync({ cwd: 'skills/neo-retro' })].sort()) {
  skills[path] = await Bun.file(`skills/neo-retro/${path}`).text();
}

// Anything ever shipped but no longer here is listed as removed, so the updater can trash it
// without each project having to record what it installed. Needs the full git history.
const git = (...args: string[]) => {
  const result = Bun.spawnSync(['git', ...args]);
  if (result.exitCode !== 0) throw new Error(`git ${args.join(' ')} failed: ${result.stderr}`);
  return result.stdout.toString().trim();
};
if (git('rev-parse', '--is-shallow-repository') !== 'false') throw new Error('Sync manifest needs full git history');

// Where a registry file lands in a project.
const target = (path: string) =>
  path
    .replace(/^src\/lib\/registry\/(ui|blocks)\//, (_, kind) => `src/lib/components/${kind === 'ui' ? 'ui/' : ''}`)
    .replace(/^src\/lib\/registry\/hooks\//, 'src/lib/hooks/')
    .replace(/^src\/lib\/registry\/lib\//, 'src/lib/');
const registryFiles = (json: string): string[] =>
  JSON.parse(json)
    .items.flatMap((item: { files?: { path: string }[] }) => item.files ?? [])
    .map((file: { path: string }) => target(file.path));

const shipped = new Set(registryFiles(await Bun.file('registry.json').text()));
const pastFiles = git('log', '--format=%H', '--', 'registry.json')
  .split('\n')
  .flatMap((commit) => registryFiles(git('show', `${commit}:registry.json`)));
const pastSkills = git('log', '--no-renames', '--diff-filter=D', '--name-only', '--format=', '--', 'skills/neo-retro')
  .split('\n')
  .filter(Boolean)
  .map((path) => path.replace(/^skills\//, '.agents/skills/'));
const removed = [
  ...new Set([
    ...pastFiles.filter((path) => path.startsWith('src/lib/') && !shipped.has(path)),
    ...pastSkills.filter((path) => !(path.replace(/^\.agents\/skills\/neo-retro\//, '') in skills)),
  ]),
].sort();

// Also published as a plain file, for projects that have no updater yet.
const updater = await Bun.file('scripts/update-neo-retro.ts').text();

mkdirSync('static/r', { recursive: true });
await Bun.write('static/r/update-neo-retro.ts', updater);
await Bun.write(
  'static/r/sync.json',
  `${JSON.stringify({ shadcnVersion: '1.8.2', dependencies: { ...pkg.dependencies, ...pkg.devDependencies }, removed, skills, updater }, null, '\t')}\n`,
);
