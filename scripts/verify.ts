import fsSync from "node:fs";
import fs from "node:fs/promises";
import path from "node:path";

const REPO_ROOT = path.resolve(import.meta.dir, "..");
const DEFAULT_PYTHON_VENV =
  "C:\\Users\\INTEGR~1\\AppData\\Local\\Temp\\claude\\daf0527b5e58a809\\c8e65a8d-cbe7-488a-8b28-de7858673d8c\\scratchpad\\venv\\Scripts\\python.exe";

function resolvePythonCmd(): string[] {
  const envPy = process.env.VERIFY_PYTHON;
  if (envPy && fsSync.existsSync(envPy)) return [envPy];
  if (fsSync.existsSync(DEFAULT_PYTHON_VENV)) return [DEFAULT_PYTHON_VENV];
  return ["uv", "run", "--with", "playwright", "--with", "pillow", "python"];
}

interface VerifyOptions {
  slug: string;
  url?: string;
  baseUrl?: string;
  widths: string;
  stride: number;
  threshold: number;
  seed: number;
  intro: boolean;
  interactions: boolean;
  oracle: boolean;
  maskPetals: boolean;
  maskSlideshow: boolean;
  clockCountdown: boolean;
  out?: string;
  port: number;
  mode: "dev" | "preview";
}

function parseArgs(argv: string[]): VerifyOptions {
  const opts: VerifyOptions = {
    slug: "city",
    widths: "390,1024,1440",
    stride: 1,
    threshold: 18,
    seed: 1337,
    intro: false,
    interactions: false,
    oracle: true,
    maskPetals: true,
    maskSlideshow: true,
    clockCountdown: false,
    port: 4179,
    mode: "dev",
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--slug" && argv[i + 1]) {
      opts.slug = argv[++i];
    } else if (arg === "--url" && argv[i + 1]) {
      opts.url = argv[++i];
    } else if (arg === "--base-url" && argv[i + 1]) {
      opts.baseUrl = argv[++i];
    } else if (arg === "--widths" && argv[i + 1]) {
      opts.widths = argv[++i];
    } else if (arg === "--stride" && argv[i + 1]) {
      opts.stride = Number(argv[++i]);
    } else if (arg === "--threshold" && argv[i + 1]) {
      opts.threshold = Number(argv[++i]);
    } else if (arg === "--seed" && argv[i + 1]) {
      opts.seed = Number(argv[++i]);
    } else if (arg === "--out" && argv[i + 1]) {
      opts.out = argv[++i];
    } else if (arg === "--port" && argv[i + 1]) {
      opts.port = Number(argv[++i]);
    } else if (arg === "--preview") {
      opts.mode = "preview";
    } else if (arg === "--intro") {
      opts.intro = true;
    } else if (arg === "--interactions") {
      opts.interactions = true;
    } else if (arg === "--no-oracle") {
      opts.oracle = false;
    } else if (arg === "--no-mask-petals") {
      opts.maskPetals = false;
    } else if (arg === "--no-mask-slideshow") {
      opts.maskSlideshow = false;
    } else if (arg === "--clock-countdown") {
      opts.clockCountdown = true;
    } else if (!arg.startsWith("--") && i === 0) {
      opts.slug = arg;
    }
  }
  return opts;
}

async function waitForServer(url: string, timeoutMs = 20000): Promise<void> {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await Bun.sleep(250);
  }
  throw new Error(`Timed out waiting for local server at ${url}`);
}

async function main(): Promise<void> {
  const opts = parseArgs(process.argv.slice(2));
  const runnerPath = path.join(REPO_ROOT, "scripts", "verify_runner.py");
  const outDir = opts.out ?? path.join(REPO_ROOT, "verify-reports", opts.slug);

  let serverProc: ReturnType<typeof Bun.spawn> | null = null;
  let targetUrl = opts.url;

  try {
    if (!targetUrl && opts.baseUrl) {
      targetUrl = `${opts.baseUrl.replace(/\/$/, "")}/t/${opts.slug}?chrome=0`;
    } else if (!targetUrl) {
      const baseUrl = `http://127.0.0.1:${opts.port}`;
      const cmd =
        opts.mode === "preview"
          ? ["bun", "run", "preview", "--", "--host", "127.0.0.1", "--port", String(opts.port)]
          : ["bun", "run", "dev", "--", "--host", "127.0.0.1", "--port", String(opts.port)];
      console.log(`[verify] starting local Vite (${opts.mode}) on ${baseUrl}...`);
      serverProc = Bun.spawn(cmd, {
        cwd: REPO_ROOT,
        stdout: "ignore",
        stderr: "pipe",
      });
      await waitForServer(baseUrl);
      targetUrl = `${baseUrl}/t/${opts.slug}?chrome=0`;
    }

    const pyArgs = [
      ...resolvePythonCmd(),
      runnerPath,
      "--slug",
      opts.slug,
      "--url",
      targetUrl,
      "--widths",
      opts.widths,
      "--stride",
      String(opts.stride),
      "--threshold",
      String(opts.threshold),
      "--seed",
      String(opts.seed),
      "--out",
      outDir,
    ];
    if (opts.intro) pyArgs.push("--intro");
    if (opts.interactions) pyArgs.push("--interactions");
    if (opts.oracle) pyArgs.push("--oracle");
    if (!opts.maskPetals) pyArgs.push("--no-mask-petals");
    if (!opts.maskSlideshow) pyArgs.push("--no-mask-slideshow");
    if (opts.clockCountdown) pyArgs.push("--clock-countdown");

    const proc = Bun.spawn(pyArgs, {
      cwd: REPO_ROOT,
      stdout: "inherit",
      stderr: "inherit",
    });
    const code = await proc.exited;
    if (code !== 0) {
      process.exit(code);
    }

    const mdPath = path.join(outDir, "report.md");
    const reportMd = await fs.readFile(mdPath, "utf8");
    console.log("\n" + reportMd);
  } finally {
    if (serverProc) {
      serverProc.kill();
    }
  }
}

if (import.meta.main) {
  await main();
}
