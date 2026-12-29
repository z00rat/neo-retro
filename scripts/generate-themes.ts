import { execSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';

const REPO_URL = 'https://github.com/mbadolato/iTerm2-Color-Schemes';
const TMP_DIR = join(process.cwd(), 'tmp/iTerm2-Color-Schemes');
const WINDOWS_TERMINAL_DIR = join(TMP_DIR, 'windowsterminal');
const MAIN_COLORS_CSS = join(process.cwd(), 'src/lib/registry/ui/style/colors.css');
const THEMES_JSON = join(process.cwd(), 'src/lib/registry/ui/style/themes.json');

// ANSI escape codes
const RESET = '\x1b[0m';
const GREEN = '\x1b[32m';
const RED = '\x1b[31m';
const CYAN = '\x1b[36m';
const BOLD = '\x1b[1m';

const COLORS = ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white'] as const;
const ALL_COLORS = [...COLORS, ...COLORS.map((c) => `bright-${c}` as const)];

const MIN_TEXT_CONTRAST = 4.5; // foreground on background
const MIN_COLOR_CONTRAST = 1.8; // each named colour against the background

// Tags only describe a theme for the picker's filters; they never drop it.
const HIGH_TEXT_CONTRAST = 10;
const HIGH_COLOR_CONTRAST = 4.5;
const SOFT_COLOR_CONTRAST = 2.5; // any colour fainter than this makes a theme "soft"
const MONO_SPREAD = 0.1; // widest OKLab hue/chroma gap between the six hues of a "mono" theme
const MIN_CHROMA = 0.04; // below this a colour reads as grey, not as its name
// Allowed OKLCH hue range (degrees) for each colour in a "true colors" theme.
const HUES = {
  red: [345, 55],
  green: [100, 185],
  yellow: [55, 120],
  blue: [210, 295],
  magenta: [280, 15],
  cyan: [165, 260],
} as const;
const HUE_NAMES = Object.keys(HUES) as (keyof typeof HUES)[];

function cloneRepoIfNeeded() {
  if (!existsSync(WINDOWS_TERMINAL_DIR)) {
    console.log(`${CYAN}Cloning iTerm2-Color-Schemes depth 1...${RESET}`);
    mkdirSync(join(process.cwd(), 'tmp'), { recursive: true });
    execSync(`git clone --depth 1 ${REPO_URL} ${TMP_DIR}`, { stdio: 'inherit' });
  }
}

function toLinearRgb(hex: string): [number, number, number] {
  let clean = hex.slice(1);
  if (clean.length === 3) clean = [...clean].map((c) => c + c).join('');
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255].map((value) => {
    const v = value / 255;
    return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  }) as [number, number, number];
}

function getLuminance(hex: string): number {
  const [r, g, b] = toLinearRgb(hex);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function getContrastRatio(hex1: string, hex2: string): number {
  const l1 = getLuminance(hex1);
  const l2 = getLuminance(hex2);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

/** The a/b (hue and chroma) plane of OKLab. */
function toOklab(hex: string) {
  const [r, g, b] = toLinearRgb(hex);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return {
    a: 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    b: 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  };
}

function slugify(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/\+/g, ' plus ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

type ColorName = (typeof ALL_COLORS)[number];
type ThemeTag = 'high-contrast' | 'soft' | 'true-colors' | 'mono';
type Palette = Record<ColorName | 'background' | 'foreground', string>;

interface ThemeOption {
  id: string;
  label: string;
  mode: 'light' | 'dark';
  tags: ThemeTag[];
}

function readPalette(content: Record<string, string>): Palette | undefined {
  const entries = [...ALL_COLORS, 'background', 'foreground'].map((name) => {
    // Windows Terminal calls magenta "purple" and uses camelCase for bright colours.
    const key = name.replace('magenta', 'purple').replace(/-(\w)/, (_, c: string) => c.toUpperCase());
    return [name, content[key]];
  });
  if (entries.some(([, hex]) => !/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(hex ?? ''))) return;
  return Object.fromEntries(entries) as Palette;
}

/** Returns why a theme would be hard to read, or undefined if it is usable. */
function getRejection(palette: Palette): string | undefined {
  const { background, foreground } = palette;
  if (getContrastRatio(background, foreground) < MIN_TEXT_CONTRAST) return 'text is hard to read';

  // black, white and bright-black are meant to sit close to the background; text on them is always readable.
  const faded = ALL_COLORS.find(
    (name) => !/black|white/.test(name) && getContrastRatio(background, palette[name]) < MIN_COLOR_CONTRAST,
  );
  if (faded) return `${faded} fades into the background`;
}

function looksLike(hex: string, hue: keyof typeof HUES): boolean {
  const { a, b } = toOklab(hex);
  const angle = ((Math.atan2(b, a) * 180) / Math.PI + 360) % 360;
  const [from, to] = HUES[hue];
  const inRange = from < to ? angle >= from && angle <= to : angle >= from || angle <= to;
  return inRange && Math.hypot(a, b) >= MIN_CHROMA;
}

function getTags(palette: Palette): ThemeTag[] {
  const { background, foreground } = palette;
  const hued = ['', 'bright-'].flatMap((prefix) =>
    HUE_NAMES.map((hue) => ({ hue, hex: palette[`${prefix}${hue}` as ColorName] })),
  );
  const faintest = Math.min(...hued.map(({ hex }) => getContrastRatio(background, hex)));
  const normal = HUE_NAMES.map((hue) => toOklab(palette[hue]));
  const spread = Math.max(...normal.flatMap((x) => normal.map((y) => Math.hypot(x.a - y.a, x.b - y.b))));

  const tags: ThemeTag[] = [];
  if (getContrastRatio(background, foreground) >= HIGH_TEXT_CONTRAST && faintest >= HIGH_COLOR_CONTRAST) {
    tags.push('high-contrast');
  }
  if (faintest < SOFT_COLOR_CONTRAST) tags.push('soft');
  if (hued.every(({ hue, hex }) => looksLike(hex, hue))) tags.push('true-colors');
  if (spread < MONO_SPREAD) tags.push('mono');
  return tags;
}

function stripEmoji(name: string): string {
  return name
    .replace(
      /\p{Extended_Pictographic}|\p{Regional_Indicator}|\p{Emoji_Modifier}|\u200D|\u20E3|\uFE0F|[\u{E0020}-\u{E007F}]/gu,
      '',
    )
    .replace(/\s+/g, ' ')
    .trim();
}

function processSchemes() {
  const files = readdirSync(WINDOWS_TERMINAL_DIR).filter((f) => f.endsWith('.json'));
  console.log(`${BOLD}${CYAN}Found ${files.length} JSON theme files.${RESET}\n`);

  const themes: ThemeOption[] = [];
  const generatedIds = new Set<string>();
  const cssBlocks: string[] = [];
  let failCount = 0;

  for (const file of files) {
    const content = JSON.parse(readFileSync(join(WINDOWS_TERMINAL_DIR, file), 'utf-8'));
    const label = stripEmoji(content.name || basename(file, '.json'));
    let id = slugify(label) || slugify(basename(file, '.json'));
    if (!id) continue;
    if (generatedIds.has(id)) id = `${id}-${slugify(basename(file, '.json'))}`;

    const palette = readPalette(content);
    const reason = palette ? getRejection(palette) : 'missing or invalid colours';
    if (!palette || reason) {
      failCount++;
      console.log(`${RED}SKIP${RESET} ${label}: ${reason}`);
      continue;
    }
    generatedIds.add(id);

    const { background: bg, foreground: fg } = palette;
    // Black or white always reaches 4.5:1, so text on a coloured fill is always readable.
    const getContrastText = (color: string) =>
      [fg, bg, '#ffffff', '#000000'].reduce((best, candidate) =>
        getContrastRatio(color, candidate) > getContrastRatio(color, best) ? candidate : best,
      );
    const declarations = (toLine: (name: ColorName) => string) =>
      [ALL_COLORS.slice(0, 8), ALL_COLORS.slice(8)].map((group) => group.map(toLine).join('\n')).join('\n\n');

    cssBlocks.push(`[data-theme='${id}'] {
${declarations((name) => `  --${name}: ${palette[name]};`)}

${declarations((name) => `  --text-on-${name}: ${getContrastText(palette[name])};`)}

  --primary-background: ${bg};
  --primary-foreground: ${fg};
}`);

    const mode: 'light' | 'dark' = getLuminance(bg) < 0.2 ? 'dark' : 'light';
    themes.push({
      id,
      label,
      mode,
      tags: getTags(palette),
    });
  }

  // Sort themes strictly alphabetically A-Z
  themes.sort((a, b) => a.label.localeCompare(b.label));

  for (const mode of ['dark', 'light'] as const) {
    if (!themes.some((theme) => theme.mode === mode)) {
      throw new Error(`Theme generation produced no ${mode} themes; refusing to write invalid generated data.`);
    }
  }

  console.log(`\n${BOLD}=====================================${RESET}`);
  console.log(`${GREEN}Accepted Themes: ${themes.length}${RESET}`);
  console.log(`${RED}Filtered Out: ${failCount}${RESET}`);
  console.log(`${BOLD}=====================================${RESET}\n`);

  writeFileSync(MAIN_COLORS_CSS, cssBlocks.join('\n\n') + '\n', 'utf-8');
  console.log(`${GREEN}Updated ${MAIN_COLORS_CSS} (${cssBlocks.length} rules).${RESET}`);

  writeFileSync(THEMES_JSON, JSON.stringify(themes, null, 2) + '\n', 'utf-8');
  console.log(`${GREEN}Updated ${THEMES_JSON} (${themes.length} themes).${RESET}`);
}

function main() {
  cloneRepoIfNeeded();
  processSchemes();
}

main();
