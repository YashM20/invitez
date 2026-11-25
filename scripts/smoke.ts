import path from "node:path";

const REPO_ROOT = path.resolve(import.meta.dir, "..");
const DEFAULT_BASE_URL = "http://127.0.0.1:5199";
const DEFAULT_PYTHON_VENV =
  process.env.VERIFY_PYTHON ??
  "C:\\Users\\INTEGR~1\\AppData\\Local\\Temp\\claude\\daf0527b5e58a809\\c8e65a8d-cbe7-488a-8b28-de7858673d8c\\scratchpad\\venv\\Scripts\\python.exe";

async function main(): Promise<void> {
  const argv = process.argv.slice(2);
  let baseUrl = DEFAULT_BASE_URL;
  const slugs: string[] = [];

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--base-url" && argv[i + 1]) {
      baseUrl = argv[++i];
    } else if (!arg.startsWith("--")) {
      slugs.push(arg);
    }
  }

  const runnerPath = path.join(REPO_ROOT, "scripts", "smoke_runner.py");
  const pyArgs = [DEFAULT_PYTHON_VENV, runnerPath, "--base-url", baseUrl, ...slugs];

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
