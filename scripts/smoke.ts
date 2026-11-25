import fs from "node:fs";
import path from "node:path";

const REPO_ROOT = path.resolve(import.meta.dir, "..");
const DEFAULT_BASE_URL = "http://127.0.0.1:5199";
const DEFAULT_PYTHON_VENV =
  "C:\\Users\\INTEGR~1\\AppData\\Local\\Temp\\claude\\daf0527b5e58a809\\c8e65a8d-cbe7-488a-8b28-de7858673d8c\\scratchpad\\venv\\Scripts\\python.exe";

const ALLOWED_WIDTHS = new Set(["390", "1024", "1440"]);

function resolvePythonCmd(): string[] {
  const envPy = process.env.VERIFY_PYTHON;
  if (envPy && fs.existsSync(envPy)) return [envPy];
  if (fs.existsSync(DEFAULT_PYTHON_VENV)) return [DEFAULT_PYTHON_VENV];
  return ["uv", "run", "--with", "playwright", "--with", "pillow", "python"];
}

async function main(): Promise<void> {
  const argv = process.argv.slice(2);
  let baseUrl = DEFAULT_BASE_URL;
  const widths: string[] = [];
  const slugs: string[] = [];

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--base-url" && argv[i + 1]) {
      baseUrl = argv[++i];
    } else if (arg === "--width" && argv[i + 1]) {
      for (const part of argv[++i].split(",")) {
        const w = part.trim();
        if (w) widths.push(w);
      }
    } else if (arg.startsWith("--width=")) {
      for (const part of arg.slice("--width=".length).split(",")) {
        const w = part.trim();
        if (w) widths.push(w);
      }
    } else if (!arg.startsWith("--")) {
      slugs.push(arg);
    }
  }

  for (const w of widths) {
    if (!ALLOWED_WIDTHS.has(w)) {
      console.error(`Invalid --width "${w}". Allowed values: 390, 1024, 1440.`);
      process.exitCode = 2;
      return;
    }
  }

  const runnerPath = path.join(REPO_ROOT, "scripts", "smoke_runner.py");
  const widthArgs = widths.flatMap((w) => ["--width", w]);
  const pyArgs = [...resolvePythonCmd(), runnerPath, "--base-url", baseUrl, ...widthArgs, ...slugs];

  const proc = Bun.spawn(pyArgs, {
    cwd: REPO_ROOT,
    stdout: "inherit",
    stderr: "inherit",
  });
  process.exitCode = await proc.exited;
}

if (import.meta.main) {
  await main();
}
