# DSHA Beta Promo

Programmatic 35-second Bilibili promo for [qiannianhuanxiang/DSHA](https://github.com/qiannianhuanxiang/DSHA).

## Two compositions

| Composition | Purpose | Release status |
|---|---|---|
| `DSHA-Beta-Review` | Offline review: temporary narration, placeholder screens, timecode and DRAFT overlay | Can render without phone recordings |
| `DSHA-Beta-Master` | Clean 1080p master: approved phone recordings, final narration and no review overlay | Blocked until all six recordings exist |

Both compositions are **1920×1080, 30fps, 35 seconds**. The review copy is not a lower-resolution layout; it uses the same frame geometry as the master so that approved feedback remains valid after replacement.

## Render from a phone

Open the **Actions** tab, choose **Render DSHA promo**, click **Run workflow**, and select `review` or `master`. The MP4 is delivered as an Artifact.

The workflow automatically:

1. downloads the current DSHA launcher icon;
2. creates the repository QR code;
3. generates procedural sound-design layers;
4. generates the selected Chinese female narration;
5. renders H.264 MP4 with Remotion;
6. uploads the video for phone download.

The small Node network fallback only handles restricted Android/proot-like environments; on GitHub's runner the normal network-interface path is used.

## Master gate

Do not render `master` until the six approved recordings are uploaded with these exact names:

- `public/recordings/01-install.mp4`
- `public/recordings/02-launch.mp4`
- `public/recordings/03-webui.mp4`
- `public/recordings/04-terminal.mp4`
- `public/recordings/05-plugins.mp4`
- `public/recordings/06-workspace.mp4`

The validation script intentionally fails if one is missing, preventing an accidental upload of placeholder content.

See [`docs/录屏清单.md`](docs/录屏清单.md) for the phone-only recording instructions.

## Local development

Requires Node.js 22+ and Python 3.12+. Run `npm ci`, then `npm run prepare:media`. The output directory is ignored because review and audio assets are generated artifacts.

Remotion is used under its current project license. This repository is an independent promo project and does not modify the DSHA source repository.
