const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const envFile = path.resolve(__dirname, '..', '.env');
const envArgs = [];

if (fs.existsSync(envFile)) {
  const lines = fs.readFileSync(envFile, 'utf-8').split('\n');
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const [key, ...rest] = trimmed.split('=');
    const value = rest.join('=').trim();
    if (key && value) envArgs.push('-e', `${key.trim()}=${value}`);
  }
}

const scriptPath = process.argv[2];
if (!scriptPath) {
  console.error('Usage: node scripts/run.js <path-to-k6-script>');
  process.exit(1);
}

const result = spawnSync('k6', ['run', ...envArgs, scriptPath], { stdio: 'inherit' });
process.exit(result.status ?? 1);
