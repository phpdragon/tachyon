import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function stripIllegalReturn(code) {
    return code.replace(/^\s*return\s+[^;]+;\s*$/gm, (match, offset, input) => {
        const after = input.slice(offset + match.length).trim();
        return after === '' ? '' : match;
    });
}

// ponytail: stdlib recursive readdir + typescript AST instead of fast-glob + @babel/{parser,traverse,types}
const srcDir = path.join(__dirname, 'src');
const entries = await fs.readdir(srcDir, { recursive: true });
const files = entries
    .filter((rel) => (rel.endsWith('.ts') || rel.endsWith('.tsx')) && !rel.endsWith('.test.ts'))
    .map((rel) => rel.replaceAll('\\', '/'))
    .sort((a, b) => (a < b ? -1 : a > b ? 1 : 0))
    .map((rel) => path.join(srcDir, rel));

console.log('Found files:', files.length);

const results = {};

for (const file of files) {
    const contentRaw = await fs.readFile(file, 'utf8');
    const content = stripIllegalReturn(contentRaw);
    const relativePath = path.relative(__dirname, file).replaceAll('\\', '/');

    const sourceFile = ts.createSourceFile(
        relativePath,
        content,
        ts.ScriptTarget.Latest,
        true,
        file.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
    );

    const addEntry = (key, node, ru = '') => {
        const cleanKey = String(key || '').trim();
        if (!cleanKey) return;
        const line =
            sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile)).line + 1;
        const location = `${relativePath}:${line}`;
        if (!results[cleanKey]) {
            results[cleanKey] = { call: cleanKey, key: cleanKey, places: [] };
        }
        const cleanRu = String(ru || '').trim();
        if (cleanRu && !results[cleanKey].ru) {
            results[cleanKey].ru = cleanRu;
        }
        results[cleanKey].places.push(location);
    };

    const BILINGUAL_EN_PROPS = new Set([
        'titleEn',
        'descEn',
        'badgeEn',
        'labelEn',
        'shortEn',
        'summaryEn',
    ]);
    const BILINGUAL_RU_MAP = {
        titleEn: 'titleRu',
        descEn: 'descRu',
        badgeEn: 'badgeRu',
        labelEn: 'labelRu',
        shortEn: 'shortRu',
        summaryEn: 'summaryRu',
    };

    function visit(node) {
        if (ts.isCallExpression(node) && ts.isIdentifier(node.expression)) {
            const fnName = node.expression.text;
            if (fnName === '_' || fnName === 'translate') {
                const arg = node.arguments[0];
                if (arg && ts.isStringLiteral(arg)) {
                    addEntry(arg.text, node);
                }
            } else if (fnName === 'tr' || fnName === '_tr') {
                const ruArg = node.arguments[0];
                const enArg = node.arguments[1];
                if (ruArg && enArg && ts.isStringLiteral(ruArg) && ts.isStringLiteral(enArg)) {
                    addEntry(enArg.text, node, ruArg.text);
                }
            }
        } else if (ts.isObjectLiteralExpression(node)) {
            const propMap = new Map();
            for (const prop of node.properties) {
                if (ts.isPropertyAssignment(prop) && (ts.isIdentifier(prop.name) || ts.isStringLiteral(prop.name))) {
                    propMap.set(prop.name.text, prop.initializer);
                }
            }
            for (const [propName, init] of propMap.entries()) {
                if (BILINGUAL_EN_PROPS.has(propName) && ts.isStringLiteral(init)) {
                    const ruInit = propMap.get(BILINGUAL_RU_MAP[propName]);
                    const ruText = ruInit && ts.isStringLiteral(ruInit) ? ruInit.text : '';
                    addEntry(init.text, init, ruText);
                } else if (propName === 'tagsEn' && ts.isArrayLiteralExpression(init)) {
                    const ruArr = propMap.get('tagsRu');
                    init.elements.forEach((el, idx) => {
                        if (ts.isStringLiteral(el)) {
                            const ruEl =
                                ruArr && ts.isArrayLiteralExpression(ruArr)
                                    ? ruArr.elements[idx]
                                    : null;
                            const ruText = ruEl && ts.isStringLiteral(ruEl) ? ruEl.text : '';
                            addEntry(el.text, el, ruText);
                        }
                    });
                }
            }
        } else if (
            relativePath === 'src/constants.ts' &&
            ts.isVariableDeclaration(node) &&
            ts.isIdentifier(node.name) &&
            (node.name.text === 'DOMAIN_LIST_OPTIONS' ||
                node.name.text === 'DOMAIN_LIST_HINTS') &&
            node.initializer &&
            ts.isObjectLiteralExpression(node.initializer)
        ) {
            for (const prop of node.initializer.properties) {
                if (ts.isPropertyAssignment(prop) && ts.isStringLiteral(prop.initializer)) {
                    addEntry(prop.initializer.text, prop.initializer);
                }
            }
        }
        ts.forEachChild(node, visit);
    }

    visit(sourceFile);
}

const outFile = path.resolve(__dirname, 'locales/calls.json');
const sorted = Object.values(results)
    .map((item) => ({
        ...item,
        places: Array.from(new Set(item.places)).sort(),
    }))
    .sort((a, b) => (a.key < b.key ? -1 : a.key > b.key ? 1 : 0));

await fs.mkdir(path.dirname(outFile), { recursive: true });
await fs.writeFile(outFile, JSON.stringify(sorted, null, 2), 'utf8');
console.log(`Extracted ${sorted.length} translations to ${outFile}`);
