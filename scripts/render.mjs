import {spawn} from 'node:child_process';
import path from 'node:path';

const target = process.argv[2] ?? 'review';
const extraArgs = process.argv.slice(3);
const isMaster = target === 'master';
const composition = isMaster ? 'DSHA-Beta-Master' : 'DSHA-Beta-Review';
const output = isMaster
  ? 'out/dsha-beta-master.mp4'
  : 'out/dsha-beta-review.mp4';
const fallback = path.resolve('scripts/node-network-fallback.cjs');
const nodeOptions = [
  process.env.NODE_OPTIONS,
  `--require=${fallback}`,
]
  .filter(Boolean)
  .join(' ');

const args = [
  'remotion',
  'render',
  'src/index.ts',
  composition,
  output,
  '--codec=h264',
  isMaster ? '--crf=17' : '--crf=24',
  '--pixel-format=yuv420p',
  ...extraArgs,
];

const child = spawn(process.platform === 'win32' ? 'npx.cmd' : 'npx', args, {
  stdio: 'inherit',
  env: {...process.env, NODE_OPTIONS: nodeOptions},
});

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
  }
  process.exit(code ?? 1);
});
