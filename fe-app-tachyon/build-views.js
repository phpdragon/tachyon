import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Module from 'node:module';
import zlib from 'node:zlib';
import ts from 'typescript';
import * as esbuild from 'esbuild';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const edition =
  (process.env.TACHYON_EDITION || 'full').toLowerCase() === 'light'
    ? 'light'
    : 'full';
const isLightEdition = edition === 'light';
const LIGHT_EXCLUDED_VIEWS = new Set(['server.ts', 'parental.ts']);

const viewsSrcDir = path.resolve(__dirname, 'src/views');
const viewsOutDir = path.resolve(
  __dirname,
  isLightEdition
    ? '../luci-app-tachyon-light/htdocs/luci-static/resources/view/tachyon'
    : '../luci-app-tachyon/htdocs/luci-static/resources/view/tachyon',
);

function stripTsTypes(tsCode, fileName) {
  if (typeof Module.stripTypeScriptTypes === 'function') {
    return Module.stripTypeScriptTypes(tsCode, {
      mode: 'strip',
    });
  }
  const transpiled = ts.transpileModule(tsCode, {
    fileName,
    compilerOptions: {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.ESNext,
      removeComments: false,
      newLine: ts.NewLineKind.LineFeed,
    },
  });
  return transpiled.outputText;
}

async function buildViews() {
  let entries = [];
  try {
    entries = await fs.readdir(viewsSrcDir);
  } catch {
    return;
  }

  const tsFiles = entries
    .filter((f) => f.endsWith('.ts') && (!isLightEdition || !LIGHT_EXCLUDED_VIEWS.has(f)))
    .sort();
  if (tsFiles.length === 0) return;

  await fs.mkdir(viewsOutDir, { recursive: true });

  if (isLightEdition) {
    for (const excluded of LIGHT_EXCLUDED_VIEWS) {
      const staleJs = path.join(viewsOutDir, excluded.replace(/\.ts$/, '.js'));
      await fs.rm(staleJs, { force: true }).catch(() => null);
    }
  }

  for (const tsFile of tsFiles) {
    const srcPath = path.join(viewsSrcDir, tsFile);
    const outFile = tsFile.replace(/\.ts$/, '.js');
    const outPath = path.join(viewsOutDir, outFile);

    let rawTs = await fs.readFile(srcPath, 'utf8');
    if (isLightEdition) {
      rawTs = rawTs.replace(
        /\/\*\s*@tachyon-full-only:start\s*\*\/[\s\S]*?\/\*\s*@tachyon-full-only:end\s*\*\//g,
        '',
      );
    }
    if (isLightEdition && tsFile === 'tachyon.ts') {
      // Remove LuCI require directives for excluded Full-only view modules so LuCI loader does not 404
      rawTs = rawTs.replace(
        /^['"]require view\.tachyon\.(?:server|parental) as [^'"]+['"];\r?\n?/gm,
        '',
      );
    }
    // Remove leading linter/TS directive comments that belong only to the TS source
    const cleanedTs = rawTs.replace(
      /^(?:\/\*[\s\S]*?\*\/\s*|\/\/[^\n]*\n\s*)*/,
      (lead) => {
        return lead
          .replace(/\/\* eslint-disable[^*]*\*\/\s*/g, '')
          .replace(/\/\/ @ts-nocheck\s*\n?/g, '');
      },
    );

    const strippedJs = stripTsTypes(cleanedTs, tsFile);
    const { code: minifiedJs } = await esbuild.transform(strippedJs, {
      loader: 'js',
      target: 'es2020',
      minifyWhitespace: true,
      minifySyntax: false,
      minifyIdentifiers: false,
      legalComments: 'none',
      define: {
        __TACHYON_EDITION__: JSON.stringify(edition),
      },
    });

    let cleanedJs = minifiedJs.replace(/\n*\/\/# sourceURL=[^\n]+\n*/g, '\n');
    if (isLightEdition) {
      rawTs = rawTs.replace(
        /\/\*\s*@tachyon-full-only:start\s*\*\/[\s\S]*?\/\*\s*@tachyon-full-only:end\s*\*\//g,
        '',
      );
    }
    if (isLightEdition && tsFile === 'tachyon.ts') {
      cleanedJs = cleanedJs.replace(
        /(['"])require view\.tachyon\.(?:server|parental) as [^'"]+\1;?/g,
        '',
      );
    }
    const luciJs = cleanedJs.replace(
      /(^|[;}\n])export default(?=\s|[{([])/,
      '$1return',
    );
    if (luciJs === cleanedJs) {
      throw new Error(
        `Missing top-level export default in generated LuCI view ${outFile}`,
      );
    }

    try {
      new Function(luciJs);
    } catch (syntaxErr) {
      throw new Error(
        `Invalid JavaScript syntax in generated LuCI view ${outFile}: ${syntaxErr.message}`,
      );
    }

    if (/\b_tr\s*\(/.test(luciJs) && !/\bfunction\s+_tr\s*\(/.test(luciJs)) {
      throw new Error(
        `LuCI view ${outFile} calls _tr(...) without defining function _tr(ru, en)`,
      );
    }

    const existing = await fs.readFile(outPath, 'utf8').catch(() => null);
    if (existing !== luciJs) {
      await fs.writeFile(outPath, luciJs, 'utf8');
    }
  }

  // Precompile all locales/tachyon.<lang>.po into static i18n_<lang>.js (+ .js.gz for compact router storage)
  const localesDir = path.resolve(__dirname, 'locales');
  const localeFiles = (await fs.readdir(localesDir).catch(() => []))
    .filter((f) => /^tachyon\.[a-zA-Z0-9_]+\.po$/.test(f))
    .sort();
  let combinedLightJs = '';
  if (isLightEdition) {
    const outFiles = await fs.readdir(viewsOutDir);
    const chunks = [];
    for (const fname of outFiles) {
      if (!fname.endsWith('.js') || /^i18n_[a-zA-Z0-9_]+\.js$/.test(fname)) continue;
      chunks.push(await fs.readFile(path.join(viewsOutDir, fname), 'utf8'));
    }
    combinedLightJs = chunks.join('\n');
  }

  for (const poFile of localeFiles) {
    const match = poFile.match(/^tachyon\.([a-zA-Z0-9_]+)\.po$/);
    if (!match) continue;
    const langCode = match[1].toLowerCase();
    const poPath = path.join(localesDir, poFile);
    const rawPo = await fs.readFile(poPath, 'utf8').catch(() => '');
    if (!rawPo) continue;

    const trMap = {};
    let curId = null;
    let curStr = null;
    let mode = null;
    const flush = () => {
      if (curId && curStr) trMap[curId] = curStr;
      curId = null;
      curStr = null;
      mode = null;
    };
    const unq = (s) => {
      try {
        return JSON.parse(s);
      } catch {
        return s.slice(1, -1);
      }
    };
    for (const rawLine of rawPo.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line.startsWith('#')) {
        if (!line) flush();
        continue;
      }
      if (line.startsWith('msgid ')) {
        flush();
        curId = unq(line.slice(6).trim());
        mode = 'id';
      } else if (line.startsWith('msgstr ')) {
        curStr = unq(line.slice(7).trim());
        mode = 'str';
      } else if (line.startsWith('"') && line.endsWith('"')) {
        const part = unq(line);
        if (mode === 'id' && curId !== null) curId += part;
        else if (mode === 'str' && curStr !== null) curStr += part;
      }
    }
    flush();

    let finalTrMap = trMap;
    if (isLightEdition) {
      finalTrMap = {};
      for (const [k, v] of Object.entries(trMap)) {
        const trimmed = k.trim();
        if (
          combinedLightJs.includes(k) ||
          (trimmed && combinedLightJs.includes(trimmed))
        ) {
          finalTrMap[k] = v;
        }
      }
    }
    const i18nJs =
      'window.TR = window.TR || {}; window.TR_RAW = ' +
      JSON.stringify(finalTrMap) +
      "; if (typeof sfh === 'function' && typeof trimws === 'function') { for (const [k, v] of Object.entries(window.TR_RAW)) { if (v) window.TR[sfh(trimws(k))] = v; } }\n";
    const i18nOut = path.join(viewsOutDir, `i18n_${langCode}.js`);
    const prevI18n = await fs.readFile(i18nOut, 'utf8').catch(() => null);
    if (prevI18n !== i18nJs) {
      await fs.writeFile(i18nOut, i18nJs, 'utf8');
    }
    const gzOut = `${i18nOut}.gz`;
    const gzBytes = zlib.gzipSync(Buffer.from(i18nJs, 'utf8'), { level: 9 });
    const prevGz = await fs.readFile(gzOut).catch(() => null);
    if (!prevGz || !prevGz.equals(gzBytes)) {
      await fs.writeFile(gzOut, gzBytes);
    }
  }

  let totalBytes = 0;
  for (const fname of await fs.readdir(viewsOutDir)) {
    if (!fname.endsWith('.js')) continue;
    const st = await fs.stat(path.join(viewsOutDir, fname));
    totalBytes += st.size;
  }

  console.log(
    `Built ${tsFiles.length} TypeScript LuCI views [${edition}] (${totalBytes} bytes total) -> ${viewsOutDir}`,
  );
}

buildViews().catch((err) => {
  console.error('❌ Failed to build TypeScript LuCI views:', err);
  process.exit(1);
});
