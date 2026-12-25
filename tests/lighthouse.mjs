// Criterion 13: mobile Performance and Accessibility of at least 90, median of three runs.
import { spawn, execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { chromium } from '@playwright/test';

const server = spawn('npx', ['astro', 'preview', '--ignore-lock', '--port', '4323'], { env: { ...process.env, PS_FIXTURE: '1' }, detached: true, stdio: 'ignore' });
const origin = 'http://localhost:4323/base-check/';
let failed = false;
try {
  for (let i = 0; ; i++) {
    if (await fetch(origin).then((r) => r.ok, () => false)) break;
    if (i > 60) throw new Error('preview did not start');
    await new Promise((r) => setTimeout(r, 500));
  }
  for (const path of ['', 'blog/thai-tech/']) {
    const runs = [];
    for (let i = 0; i < 3; i++) {
      const { stdout } = await promisify(execFile)(
        'npx',
        ['lighthouse', origin + path, '--output=json', '--quiet', '--only-categories=performance,accessibility', '--chrome-flags=--headless=new --no-sandbox'],
        { env: { ...process.env, CHROME_PATH: chromium.executablePath() }, maxBuffer: 64e6 },
      );
      const report = JSON.parse(stdout);
      runs.push(report.categories);
      const a = report.audits;
      console.log(`  FCP ${a['first-contentful-paint'].displayValue}, LCP ${a['largest-contentful-paint'].displayValue}, TBT ${a['total-blocking-time'].displayValue}, CLS ${a['cumulative-layout-shift'].displayValue}`);
      if (i === 0) for (const x of Object.values(a)) if (x.score !== null && x.score < 0.9 && !/paint|speed|interactive/.test(x.id)) console.log(`  improve: ${x.id} ${x.displayValue ?? ''}`);
    }
    for (const c of ['performance', 'accessibility']) {
      const score = Math.round(runs.map((r) => r[c].score).sort((a, b) => a - b)[1] * 100);
      console.log(`${score >= 90 ? 'pass' : 'FAIL'} ${c} ${score} /${path}`);
      failed ||= score < 90;
    }
  }
} finally {
  process.kill(-server.pid);
}
process.exit(failed ? 1 : 0);
