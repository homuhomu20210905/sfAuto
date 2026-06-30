import fs from "node:fs";
import path from "node:path";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const cwd = process.cwd();
const claspPath = path.join(cwd, ".clasp.json");

function extractScriptId(value) {
  if (!value) return "";
  const trimmed = value.trim();
  const urlMatch = trimmed.match(/\/d\/([a-zA-Z0-9_-]+)/);
  if (urlMatch) return urlMatch[1];

  const idMatch = trimmed.match(/^[a-zA-Z0-9_-]{20,}$/);
  if (idMatch) return trimmed;

  return "";
}

function createClaspConfig(scriptId) {
  return {
    scriptId,
    rootDir: "dist",
    scriptExtensions: [".js", ".gs"],
    htmlExtensions: [".html"],
    jsonExtensions: [".json"],
    filePushOrder: [],
    skipSubdirectories: false,
  };
}

async function askScriptId() {
  const rl = readline.createInterface({ input, output });
  try {
    const answer = await rl.question(
      "Apps Script URL または scriptId を入力してください: ",
    );
    return answer;
  } finally {
    rl.close();
  }
}

async function main() {
  const arg = process.argv[2] || process.env.CLASP_SCRIPT_ID || "";
  const raw = arg || (await askScriptId());
  const scriptId = extractScriptId(raw);

  if (!scriptId) {
    console.error("scriptId を判定できませんでした。");
    console.error("URL 例: https://script.google.com/d/<SCRIPT_ID>/edit");
    console.error("実行例: npm run clasp:init -- <SCRIPT_ID>");
    process.exit(1);
  }

  const config = createClaspConfig(scriptId);
  if (fs.existsSync(claspPath)) {
    console.error(".clasp.json が既に存在します。上書きする場合は削除してから実行してください。");
    process.exit(1);
  }
  fs.writeFileSync(claspPath, `${JSON.stringify(config, null, 2)}\n`, "utf8");

  console.log(".clasp.json を作成しました。");
  console.log(`scriptId: ${scriptId}`);
  console.log("rootDir: dist");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
