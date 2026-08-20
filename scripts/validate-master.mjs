import {access} from 'node:fs/promises';
import path from 'node:path';

const required = [
  '01-install.mp4',
  '02-launch.mp4',
  '03-webui.mp4',
  '04-terminal.mp4',
  '05-plugins.mp4',
  '06-workspace.mp4',
];

const missing = [];
for (const filename of required) {
  try {
    await access(path.join(process.cwd(), 'public', 'recordings', filename));
  } catch {
    missing.push(filename);
  }
}

if (missing.length > 0) {
  throw new Error(
    `Master render blocked. Missing approved recordings: ${missing.join(', ')}`,
  );
}

console.log('All approved recordings are present.');
