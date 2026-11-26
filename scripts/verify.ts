import fsSync from "node:fs";
import fs from "node:fs/promises";
import path from "node:path";

const REPO_ROOT = path.resolve(import.meta.dir, "..");

function resolvePythonCmd(): string[] {
  const envPy = process.env.VERIFY_PYTHON;
  if (envPy && fsSync.existsSync(envPy)) return [envPy];
  return ["uv", "run", "--with", "playwright", "--with", "pillow", "python"];
}

function printHelp(): void {
  console.log(`Usage: bun run scripts/verify.ts [slug] [options]

Options:
  --slug <slug>         Template slug to verify (default: city; also accepted as 1st positional arg)
  --base-url <url>      Base URL of an already-running Vite server (appends /t/<slug>?chrome=0)
  --url <url>           Full target URL to verify directly
  --widths <list>       Comma-separated widths (default: 390,1024,1440)
  --stride <n>          Sample every Nth reference scroll offset (default: 1)
  --threshold <n>       Per-channel RGB abs delta threshold (default: 18)
  --seed <n>            Deterministic Math.random seed (default: 1337)
  --intro               Capture and diff intro timelines (390, 1440)
  --interactions        Verify music toggle, slideshow autoplay/dots, and countdown tick
  --no-oracle           Skip style-oracle height/section comparison
  --no-mask-petals      Do not mask unseeded falling-petal canvases
  --no-mask-slideshow   Do not mask wall-clock slideshow viewport regions
  --clock-countdown     Use E5 countdown clock offset during scroll/intro captures
  --out <dir>           Output report directory (default: verify-reports/<slug>)
  --port <n>            Local Vite port if verify starts its own server (default: 4179)
  --preview             Build and serve via \`vite build\` + \`vite preview\` (default when spawning a server)
  --dev                 Start \`bun run dev\` instead of building + previewing when spawning a server
  --no-build            Skip \`bun run build\` before \`vite preview\` (reuse existing dist/)
  --y-range <a:b>       Only capture scroll offsets in [a, b] (e.g. 0:3000)
  --ref-cadence         Advance the virtual clock per frame by the reference capture's real cadence
  --det-ref             Diff against deterministic live-original captures in screenshots/reference-det/
                        (auto-captures from the live original URL if missing or stride/seed changed)
  --recapture-det-ref   With --det-ref, force fresh recapture of screenshots/reference-det/ from live original
  --det-ref-only        Only capture screenshots/reference-det/ from live original (skip local server & diff)
  --det-ref-dir <dir>   Optional custom directory for deterministic reference captures (default: reference-det/)
  -h, --help            Show this help message and exit

Environment:
  VERIFY_PYTHON         Optional path to a Python executable with playwright + pillow
                        (defaults to: uv run --with playwright --with pillow python)`);
}

interface VerifyOptions {
  help: boolean;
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
  noBuild: boolean;
  yRange?: string;
  refCadence?: boolean;
  detRef: boolean;
  recaptureDetRef: boolean;
  detRefOnly: boolean;
  detRefDir?: string;
}

function parseArgs(argv: string[]): VerifyOptions {
  const opts: VerifyOptions = {
    help: false,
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
    mode: "preview",
    noBuild: false,
    detRef: false,
    recaptureDetRef: false,
    detRefOnly: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "-h" || arg === "--help") {
      opts.help = true;
    } else if (arg === "--slug" && argv[i + 1]) {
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
    } else if (arg === "--dev") {
      opts.mode = "dev";
    } else if (arg === "--no-build") {
      opts.noBuild = true;
    } else if (arg === "--ref-cadence") {
      opts.refCadence = true;
    } else if (arg === "--y-range" && argv[i + 1]) {
      opts.yRange = argv[++i];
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
    } else if (arg === "--det-ref") {
      opts.detRef = true;
    } else if (arg === "--recapture-det-ref") {
      opts.detRef = true;
      opts.recaptureDetRef = true;
    } else if (arg === "--det-ref-only") {
      opts.detRef = true;
      opts.detRefOnly = true;
    } else if (arg === "--det-ref-dir" && argv[i + 1]) {
      opts.detRefDir = argv[++i];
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
  if (opts.help) {
    printHelp();
    return;
  }
  const runnerPath = path.join(REPO_ROOT, "scripts", "verify_runner.py");
  const outDir = opts.out ?? path.join(REPO_ROOT, "verify-reports", opts.slug);

  let serverProc: ReturnType<typeof Bun.spawn> | null = null;
  const stopServer = () => {
    if (serverProc) {
      const pid = serverProc.pid;
      if (process.platform === "win32" && pid) {
        try {
          Bun.spawnSync(["taskkill", "/PID", String(pid), "/T", "/F"], {
            stdout: "ignore",
            stderr: "ignore",
          });
        } catch {
          // ignore if already exited
        }
      }
      try {
        serverProc.kill();
      } catch {
        // ignore if already exited
      }
      serverProc = null;
    }
  };
  const onSignal = (sig: NodeJS.Signals) => {
    stopServer();
    process.exit(sig === "SIGINT" ? 130 : 143);
  };
  process.on("SIGINT", onSignal);
  process.on("SIGTERM", onSignal);

  let targetUrl = opts.url;

  try {
    if (opts.detRefOnly) {
      targetUrl = targetUrl ?? "";
    } else if (!targetUrl && opts.baseUrl) {
      targetUrl = `${opts.baseUrl.replace(/\/$/, "")}/t/${opts.slug}?chrome=0`;
    } else if (!targetUrl) {
      const baseUrl = `http://127.0.0.1:${opts.port}`;
      if (opts.mode === "preview" && !opts.noBuild) {
        console.log("[verify] building production bundle (`bun run build`)...");
        const buildProc = Bun.spawn(["bun", "run", "build"], {
          cwd: REPO_ROOT,
          stdout: "inherit",
          stderr: "inherit",
        });
        const buildCode = await buildProc.exited;
        if (buildCode !== 0) {
          throw new Error(`vite build failed with exit code ${buildCode}`);
        }
      }
      const cmd =
        opts.mode === "preview"
          ? [
              "bun",
              "run",
              "preview",
              "--",
              "--host",
              "127.0.0.1",
              "--port",
              String(opts.port),
              "--strictPort",
            ]
          : [
              "bun",
              "run",
              "dev",
              "--",
              "--host",
              "127.0.0.1",
              "--port",
              String(opts.port),
              "--strictPort",
            ];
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
    if (opts.yRange) pyArgs.push("--y-range", opts.yRange);
    if (opts.refCadence) pyArgs.push("--ref-cadence");
    if (opts.detRef) pyArgs.push("--det-ref");
    if (opts.recaptureDetRef) pyArgs.push("--recapture-det-ref");
    if (opts.detRefOnly) pyArgs.push("--det-ref-only");
    if (opts.detRefDir) pyArgs.push("--det-ref-dir", opts.detRefDir);

    const proc = Bun.spawn(pyArgs, {
      cwd: REPO_ROOT,
      stdout: "inherit",
      stderr: "inherit",
    });
    const code = await proc.exited;
    if (code !== 0) {
      process.exitCode = code;
      return;
    }

    if (!opts.detRefOnly) {
      const mdPath = path.join(outDir, "report.md");
      const reportMd = await fs.readFile(mdPath, "utf8");
      console.log("\n" + reportMd);
    }
  } finally {
    process.off("SIGINT", onSignal);
    process.off("SIGTERM", onSignal);
    stopServer();
  }
}

if (import.meta.main) {
  await main();
}
