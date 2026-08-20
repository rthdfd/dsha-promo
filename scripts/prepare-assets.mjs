import {access, mkdir, writeFile} from 'node:fs/promises';
import path from 'node:path';
import QRCode from 'qrcode';

const root = process.cwd();
const publicDir = path.join(root, 'public');
const logoPath = path.join(publicDir, 'logo.png');
const qrPath = path.join(publicDir, 'qr.svg');
const manifestPath = path.join(root, 'src', 'media-manifest.ts');
const logoUrl =
  'https://raw.githubusercontent.com/qiannianhuanxiang/DSHA/main/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png';

const recordingNames = [
  '01-install.mp4',
  '02-launch.mp4',
  '03-webui.mp4',
  '04-terminal.mp4',
  '05-plugins.mp4',
  '06-workspace.mp4',
];
const audioNames = [
  'narration-01.mp3',
  'narration-02.mp3',
  'narration-03.mp3',
  'narration-04.mp3',
  'narration-05.mp3',
  'narration-06.mp3',
  'bed.wav',
  'impact.wav',
  'layer.wav',
  'transition.wav',
  'success.wav',
];

await mkdir(path.join(publicDir, 'audio'), {recursive: true});
await mkdir(path.join(publicDir, 'recordings'), {recursive: true});

try {
  await access(logoPath);
} catch {
  const response = await fetch(logoUrl);
  if (!response.ok) {
    throw new Error(`Unable to fetch DSHA logo: ${response.status}`);
  }
  await writeFile(logoPath, Buffer.from(await response.arrayBuffer()));
}

await QRCode.toFile(qrPath, 'https://github.com/qiannianhuanxiang/DSHA', {
  type: 'svg',
  margin: 1,
  color: {dark: '#1A2230', light: '#FFFFFF'},
  width: 320,
});

const exists = async (filename) => {
  try {
    await access(filename);
    return true;
  } catch {
    return false;
  }
};

const recordings = Object.fromEntries(
  await Promise.all(
    recordingNames.map(async (name) => [
      name,
      await exists(path.join(publicDir, 'recordings', name)),
    ]),
  ),
);
const audio = Object.fromEntries(
  await Promise.all(
    audioNames.map(async (name) => [
      name,
      await exists(path.join(publicDir, 'audio', name)),
    ]),
  ),
);

const source = `export const mediaManifest = ${JSON.stringify(
  {logo: true, qr: true, recordings, audio},
  null,
  2,
)} as const;\n`;
await writeFile(manifestPath, source, 'utf8');
console.log('Prepared DSHA logo, QR code, and media manifest.');
