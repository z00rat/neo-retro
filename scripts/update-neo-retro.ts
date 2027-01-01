import { mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';

const force = process.argv.includes('--force');

// --overwrite below replaces files, so refuse to run over uncommitted work. The updater
// itself is excluded, because replacing it must not block the run that follows.
if (!force) {
  const status = Bun.spawnSync(['git', 'status', '--porcelain', '--', '.', ':(exclude)scripts/update-neo-retro.ts']);
  if (status.exitCode !== 0) throw new Error('git status failed; commit your work or pass --force');
  if (status.stdout.toString().trim()) {
    console.error('Uncommitted changes found. Commit or stash them, or run with --force to overwrite.');
    process.exit(1);
  }
}

const config = await Bun.file('components.json').json();
if (typeof config.registry !== 'string') throw new Error('components.json has no registry URL');
const registry = config.registry.replace(/\/$/, '');

// Published by the same deploy as the components, so the updater, package versions and skills
// cannot drift from them.
const syncUrl = `${registry}/sync.json`;
const syncResponse = await fetch(syncUrl);
if (!syncResponse.ok) throw new Error(`Sync manifest request failed: ${syncResponse.status} ${syncUrl}`);
const manifest = await syncResponse.json();
if (typeof manifest.updater !== 'string') throw new Error('Sync manifest has no updater');

// Update this script first, so repos with an older copy pick up new sync steps. Punctuation a
// formatter may change is ignored, so that a project's own style does not count as a change.
const squash = (source: string) => source.replace(/[\s'",;()]/g, '');
if (squash(manifest.updater) !== squash(await Bun.file(import.meta.path).text())) {
  const replace = prompt('A newer version of this updater exists. Replace it and continue? [y/N]');
  if (replace && /^(y|yes)$/i.test(replace.trim())) {
    await Bun.write(import.meta.path, manifest.updater);
    const format = Bun.spawnSync(['bun', 'x', 'prettier', '--write', import.meta.path], {
      stdio: ['ignore', 'inherit', 'inherit'],
    });
    if (format.exitCode !== 0) console.warn('Could not format the new updater; continuing.');
    const rerun = Bun.spawnSync(['bun', import.meta.path, ...process.argv.slice(2)], {
      stdio: ['inherit', 'inherit', 'inherit'],
    });
    process.exit(rerun.exitCode ?? 1);
  }
}

const registryUrl = `${registry}/index.json`;
const registryResponse = await fetch(registryUrl);
if (!registryResponse.ok) throw new Error(`Registry request failed: ${registryResponse.status} ${registryUrl}`);

const index = await registryResponse.json();
const items = Array.isArray(index) ? index : index.items;
if (!Array.isArray(items) || items.length === 0) throw new Error('Registry index has no items');

const names: string[] = [];
const dependencies = new Set<string>();
for (const item of items) {
  if (typeof item.name !== 'string' || !/^[a-z0-9][a-z0-9-]*$/.test(item.name)) {
    throw new Error(`Invalid registry item name: ${item.name}`);
  }
  names.push(item.name);
  for (const name of [...(item.dependencies ?? []), ...(item.devDependencies ?? [])]) {
    if (typeof name !== 'string') throw new Error(`Invalid package dependency on registry item ${item.name}`);
    dependencies.add(name);
  }
}

const sourceDependencies: Record<string, unknown> = manifest.dependencies ?? {};
const shadcnVersion: unknown = manifest.shadcnVersion;
if (typeof shadcnVersion !== 'string' || !/^\d+\.\d+\.\d+$/.test(shadcnVersion)) {
  throw new Error('Sync manifest has no pinned shadcn-svelte version');
}
// Files this updater installed last time that the design system no longer ships. Anything it
// never installed is left alone.
const installedPath = 'neo-retro-files.json';
const isInstallable = (path: unknown): path is string =>
  typeof path === 'string' && path.startsWith('src/lib/') && !path.split('/').includes('..');
const files: unknown = manifest.files;
if (!Array.isArray(files) || files.length === 0 || !files.every(isInstallable)) {
  throw new Error('Sync manifest has no valid file list');
}
const skillTargets = (paths: string[]) => paths.map((path) => `.agents/skills/neo-retro/${path}`);
const installed = (await Bun.file(installedPath).exists()) ? await Bun.file(installedPath).json() : [];
const current = new Set([...files, ...skillTargets(Object.keys(manifest.skills ?? {}))]);
const removed: string[] = [];
for (const path of installed as unknown[]) {
  const owned =
    typeof path === 'string' &&
    (path.startsWith('src/lib/') || path.startsWith('.agents/skills/neo-retro/')) &&
    !path.split('/').includes('..');
  if (owned && !current.has(path) && (await Bun.file(path).exists())) removed.push(path);
}
const projectPackage = await Bun.file('package.json').json();
const existingDependencies = new Set([
  ...Object.keys(projectPackage.dependencies ?? {}),
  ...Object.keys(projectPackage.devDependencies ?? {}),
]);
for (const name of existingDependencies) {
  if (typeof sourceDependencies[name] === 'string') dependencies.add(name);
}

const updatedDependencies: Record<string, string> = {};
for (const name of dependencies) {
  const version = sourceDependencies[name];
  if (typeof version !== 'string') throw new Error(`No version for ${name} in the design-system package.json`);
  updatedDependencies[name] = version;
}

const skills = Object.entries((manifest.skills ?? {}) as Record<string, unknown>).map(([path, content]) => {
  if (path.split('/').some((part) => !/^[a-zA-Z0-9._-]+$/.test(part) || part === '..') || typeof content !== 'string') {
    throw new Error(`Invalid skill file: ${path}`);
  }
  return { target: `.agents/skills/neo-retro/${path}`, content };
});
if (skills.length === 0) throw new Error('Sync manifest has no skill files');

console.log(
  `Found ${names.length} registry items, ${dependencies.size} package dependencies, and ${skills.length} skill files.`,
);
console.log(names.join(', '));
console.log(`Skills: ${skills.map((skill) => skill.target).join(', ')}`);
if (removed.length > 0) console.log(`No longer in the design system, will be trashed: ${removed.join(', ')}`);
const answer = prompt('Overwrite these items and sync their package versions? [y/N]');
if (!answer || !/^(y|yes)$/i.test(answer.trim())) {
  console.log('Cancelled.');
  process.exit(0);
}

const update = Bun.spawnSync(['bun', 'x', `shadcn-svelte@${shadcnVersion}`, 'add', '--yes', '--overwrite', ...names], {
  stdout: 'inherit',
  stderr: 'inherit',
});
if (update.exitCode !== 0) process.exit(update.exitCode ?? 1);

projectPackage.devDependencies ??= {};
for (const [name, version] of Object.entries(updatedDependencies)) {
  const section = projectPackage.dependencies?.[name] ? projectPackage.dependencies : projectPackage.devDependencies;
  section[name] = version;
}
await Bun.write('package.json', `${JSON.stringify(projectPackage, null, 2)}\n`);

for (const skill of skills) {
  await mkdir(dirname(skill.target), { recursive: true });
  await Bun.write(skill.target, skill.content);
}

// Trash rather than delete, so a removal can be undone.
const trash = Bun.which('trash-put') ?? Bun.which('trash');
for (const path of removed) {
  if (!trash) console.warn(`No trash command found; remove by hand: ${path}`);
  else if (Bun.spawnSync([trash, path], { stderr: 'inherit' }).exitCode !== 0) process.exit(1);
}
// Without a trash command the old files stay listed, so the next run reports them again.
const record = [...current, ...(trash ? [] : removed)].sort();
await Bun.write(installedPath, `${JSON.stringify(record, null, 2)}\n`);

for (const args of [['install'], ['run', 'format'], ['run', 'check']]) {
  const result = Bun.spawnSync(['bun', ...args], { stdout: 'inherit', stderr: 'inherit' });
  if (result.exitCode !== 0) process.exit(result.exitCode ?? 1);
}
