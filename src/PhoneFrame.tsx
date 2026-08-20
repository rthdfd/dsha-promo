import React from 'react';
import {Video} from '@remotion/media';
import {
  Check,
  Download,
  FolderOpen,
  Gauge,
  Play,
  Search,
  Terminal,
  Wrench,
} from 'lucide-react';
import {interpolate, staticFile, useCurrentFrame} from 'remotion';
import {mediaManifest} from './media-manifest';
import {fontMono, fontSans, palette} from './theme';

type ScreenKind = 'install' | 'launch' | 'webui' | 'terminal' | 'plugins' | 'workspace';

const recordingByKind: Record<ScreenKind, keyof typeof mediaManifest.recordings> = {
  install: '01-install.mp4',
  launch: '02-launch.mp4',
  webui: '03-webui.mp4',
  terminal: '04-terminal.mp4',
  plugins: '05-plugins.mp4',
  workspace: '06-workspace.mp4',
};

const Button: React.FC<{label: string; primary?: boolean}> = ({label, primary}) => (
  <div
    style={{
      height: 54,
      borderRadius: 10,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: primary ? palette.white : palette.secondary,
      background: primary ? palette.accent : palette.raised,
      border: primary ? 'none' : `1px solid ${palette.line}`,
      fontFamily: fontSans,
      fontWeight: 700,
      fontSize: 18,
    }}
  >
    {label}
  </div>
);

const InstallMock: React.FC = () => {
  const frame = useCurrentFrame();
  const steps = [
    'Linux 环境 · rootfs',
    '基础工具 · apt',
    'Node.js 24 · arm64',
    'pnpm / node-gyp',
    'deepseek-harness',
    '安全与补丁',
  ];
  const active = Math.min(steps.length - 1, Math.floor(frame / 20));

  return (
    <div style={{padding: 24, height: '100%', fontFamily: fontSans, color: palette.text}}>
      <div style={{fontSize: 19, color: palette.muted, marginBottom: 14}}>设置 / 安装</div>
      <div style={{padding: 22, borderRadius: 18, background: palette.card, border: `1px solid ${palette.line}`}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <b style={{fontSize: 23}}>{active >= 5 ? '环境安装完成' : '正在准备运行环境'}</b>
          <span style={{fontFamily: fontMono, color: palette.accent}}>{Math.round(((active + 1) / steps.length) * 100)}%</span>
        </div>
        <div style={{height: 8, borderRadius: 8, background: palette.raised, marginTop: 18, overflow: 'hidden'}}>
          <div style={{height: '100%', width: `${((active + 1) / steps.length) * 100}%`, background: palette.accent}} />
        </div>
      </div>
      <div style={{marginTop: 16, padding: 20, borderRadius: 18, background: palette.card, border: `1px solid ${palette.line}`}}>
        <div style={{fontSize: 15, color: palette.muted, marginBottom: 12}}>分步安装 · 每步可独立更新</div>
        {steps.map((step, index) => (
          <div
            key={step}
            style={{
              height: 52,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              marginTop: 8,
              padding: '0 14px',
              borderRadius: 10,
              background: index === active ? palette.accentDim : palette.surface,
              border: `1px solid ${index === active ? '#B8C9EA' : palette.line}`,
              color: index <= active ? palette.text : palette.muted,
              fontSize: 17,
            }}
          >
            <span
              style={{
                width: 25,
                height: 25,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 13,
                background: index < active ? palette.ok : index === active ? palette.accent : palette.inset,
                color: palette.white,
                fontSize: 13,
              }}
            >
              {index < active ? <Check size={16} /> : index + 1}
            </span>
            {step}
          </div>
        ))}
      </div>
    </div>
  );
};

const LaunchMock: React.FC<{webui?: boolean}> = ({webui}) => {
  const frame = useCurrentFrame();
  const ready = frame > 35 || webui;
  return (
    <div style={{padding: 24, height: '100%', fontFamily: fontSans, color: palette.text}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18}}>
        <div style={{width: 50, height: 50, borderRadius: 12, background: palette.accentDim, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Play size={25} color={palette.accent} fill={palette.accent} />
        </div>
        <div>
          <b style={{fontSize: 25}}>启动</b>
          <div style={{fontSize: 15, color: palette.muted}}>DeepSeek Harness Web UI</div>
        </div>
      </div>
      <div style={{padding: 22, borderRadius: 18, background: palette.card, border: `1px solid ${palette.line}`}}>
        <div style={{fontSize: 23, fontWeight: 800, color: ready ? palette.ok : palette.warn}}>
          {ready ? 'Web UI 已就绪' : '正在启动 Web UI…'}
        </div>
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginTop: 18}}>
          <Button label="启动" primary />
          <Button label="重启" />
          <Button label="停止" />
        </div>
      </div>
      <div
        style={{
          marginTop: 16,
          height: 600,
          borderRadius: 18,
          overflow: 'hidden',
          background: webui ? palette.dark : palette.raised,
          border: `1px solid ${palette.line}`,
        }}
      >
        {webui ? (
          <div style={{height: '100%', padding: 18, color: '#D8E1EE', fontFamily: fontSans}}>
            <div style={{display: 'flex', justifyContent: 'space-between', paddingBottom: 14, borderBottom: `1px solid ${palette.darkLine}`}}>
              <b>DeepSeek Harness</b>
              <span style={{fontFamily: fontMono, color: '#7ED6A2'}}>● 127.0.0.1:3080</span>
            </div>
            <div style={{marginTop: 20, padding: 16, borderRadius: 14, background: palette.darkRaised}}>
              <div style={{fontSize: 14, color: '#8290A3'}}>USER</div>
              <div style={{fontSize: 18, marginTop: 7}}>检查当前工作区，并列出下一步任务。</div>
            </div>
            <div style={{marginTop: 12, padding: 16, borderRadius: 14, border: `1px solid ${palette.darkLine}`}}>
              <div style={{fontSize: 14, color: '#7DA7F4'}}>HARNESS</div>
              <div style={{fontSize: 18, lineHeight: 1.55, marginTop: 7}}>正在读取工作区…<br />已发现 Android 项目与构建配置。</div>
              <div style={{marginTop: 16, height: 8, borderRadius: 8, background: '#263244', overflow: 'hidden'}}>
                <div style={{width: `${50 + (frame % 45)}%`, height: '100%', background: '#7DA7F4'}} />
              </div>
            </div>
          </div>
        ) : (
          <div style={{height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: palette.muted, fontSize: 17}}>
            启动后在此打开内置 Web UI
          </div>
        )}
      </div>
    </div>
  );
};

const TerminalMock: React.FC = () => {
  const frame = useCurrentFrame();
  const lines = [
    '$ uname -m',
    'aarch64',
    '$ node --version',
    'v24.3.0',
    '$ dsh --version',
    'deepseek-harness · ready',
    '$ curl 127.0.0.1:3090/health',
    '{"device_shell":"ready"}',
  ];
  const visible = Math.min(lines.length, 2 + Math.floor(frame / 13));
  return (
    <div style={{height: '100%', padding: 24, background: palette.surface, fontFamily: fontSans}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <span style={{padding: '9px 14px', borderRadius: 12, background: palette.card, border: `1px solid ${palette.line}`, fontFamily: fontMono}}>Ubuntu · proot</span>
        <span style={{fontSize: 15, color: palette.muted}}>中止　清理</span>
      </div>
      <div style={{marginTop: 16, height: 720, borderRadius: 18, background: palette.dark, color: '#B9C7D9', padding: 22, fontFamily: fontMono, fontSize: 18, lineHeight: 1.85}}>
        {lines.slice(0, visible).map((line) => (
          <div key={line} style={{color: line.startsWith('$') ? '#7ED6A2' : '#B9C7D9'}}>{line}</div>
        ))}
        <span style={{display: 'inline-block', width: 11, height: 22, background: '#7DA7F4', opacity: frame % 20 < 10 ? 1 : 0}} />
      </div>
    </div>
  );
};

const PluginsMock: React.FC = () => {
  const plugins = [
    {name: 'device-shell', detail: '通过 3090 Bridge 执行设备命令', icon: Terminal},
    {name: 'screen-ocr-operator', detail: '读取屏幕并批量执行操作', icon: Gauge},
    {name: 'dsh-mobile-adapt', detail: '移动端 Web UI 适配', icon: Wrench},
  ];
  return (
    <div style={{height: '100%', padding: 24, background: palette.surface, fontFamily: fontSans, color: palette.text}}>
      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10}}><Button label="插件市场" primary /><Button label="已装插件" /></div>
      <div style={{marginTop: 16, height: 50, borderRadius: 10, border: `1px solid ${palette.line}`, background: palette.card, color: palette.muted, display: 'flex', alignItems: 'center', padding: '0 14px', gap: 10}}><Search size={19} /> 搜索插件名称…</div>
      <div style={{marginTop: 14, display: 'grid', gap: 12}}>
        {plugins.map(({name, detail, icon: Icon}) => (
          <div key={name} style={{padding: 18, borderRadius: 16, background: palette.card, border: `1px solid ${palette.line}`, display: 'flex', gap: 14, alignItems: 'center'}}>
            <div style={{width: 46, height: 46, borderRadius: 12, background: palette.accentDim, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icon color={palette.accent} size={24} /></div>
            <div style={{flex: 1}}><b style={{fontFamily: fontMono, fontSize: 17}}>{name}</b><div style={{marginTop: 5, color: palette.muted, fontSize: 15}}>{detail}</div></div>
            <Download color={palette.muted} size={20} />
          </div>
        ))}
      </div>
    </div>
  );
};

const WorkspaceMock: React.FC = () => (
  <div style={{height: '100%', padding: 24, background: palette.surface, fontFamily: fontSans, color: palette.text}}>
    <b style={{fontSize: 28}}>工作区</b>
    <div style={{fontSize: 16, color: palette.muted, marginTop: 6}}>文件共享 · 备份 / 恢复 · 环境管理</div>
    <div style={{marginTop: 20, padding: 20, borderRadius: 18, background: palette.card, border: `1px solid ${palette.line}`}}>
      <div style={{display: 'flex', gap: 14, alignItems: 'center'}}><FolderOpen color={palette.accent} /><b style={{fontSize: 21}}>免 ROOT 文件共享</b></div>
      {['workspace/', '.dsh/', 'sessions/', 'logs/'].map((name, index) => (
        <div key={name} style={{height: 52, marginTop: 10, padding: '0 14px', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: index === 0 ? palette.accentDim : palette.surface, border: `1px solid ${palette.line}`}}>
          <span style={{fontFamily: fontMono}}>{name}</span><span style={{color: palette.muted}}>打开 ›</span>
        </div>
      ))}
    </div>
    <div style={{marginTop: 16, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12}}><Button label="备份配置" primary /><Button label="恢复配置" /></div>
  </div>
);

const MockScreen: React.FC<{kind: ScreenKind}> = ({kind}) => {
  if (kind === 'install') return <InstallMock />;
  if (kind === 'launch') return <LaunchMock />;
  if (kind === 'webui') return <LaunchMock webui />;
  if (kind === 'terminal') return <TerminalMock />;
  if (kind === 'plugins') return <PluginsMock />;
  return <WorkspaceMock />;
};

export const PhoneFrame: React.FC<{
  kind: ScreenKind;
  review: boolean;
  width?: number;
  label?: string;
}> = ({kind, review, width = 520, label}) => {
  const frame = useCurrentFrame();
  const filename = recordingByKind[kind];
  const hasRecording = mediaManifest.recordings[filename];
  const height = width * 2.04;
  const bob = interpolate(Math.sin(frame / 28), [-1, 1], [-4, 4]);

  return (
    <div style={{position: 'relative', width, height, transform: `translateY(${bob}px)`}}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: width * 0.09,
          background: '#080A0E',
          boxShadow: '0 36px 80px rgba(16, 25, 38, 0.22)',
          border: '2px solid #252C37',
          padding: width * 0.025,
        }}
      >
        <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: width * 0.07, overflow: 'hidden', background: palette.surface}}>
          <div style={{height: 42, background: palette.surface, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 18px', fontFamily: fontSans, fontSize: 13, color: palette.secondary}}>
            <b>10:24</b><span>5G　▰ 86%</span>
          </div>
          <div style={{height: 64, background: palette.card, borderBottom: `1px solid ${palette.line}`, display: 'flex', alignItems: 'center', gap: 12, padding: '0 18px', fontFamily: fontSans}}>
            <img src={staticFile('logo.png')} style={{width: 37, height: 37, borderRadius: 9}} />
            <b style={{fontSize: 20}}>DSHA</b>
            <span style={{marginLeft: 'auto', color: palette.muted, fontFamily: fontMono, fontSize: 13}}>BETA</span>
          </div>
          <div style={{height: `calc(100% - 106px)`, position: 'relative', overflow: 'hidden'}}>
            {hasRecording ? (
              <Video src={staticFile(`recordings/${filename}`)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
            ) : (
              <MockScreen kind={kind} />
            )}
            {review && !hasRecording ? (
              <div style={{position: 'absolute', left: 14, right: 14, bottom: 14, padding: '9px 12px', borderRadius: 9, background: 'rgba(196,90,90,0.91)', color: palette.white, fontFamily: fontMono, fontSize: 13, textAlign: 'center'}}>
                PLACEHOLDER · {filename}
              </div>
            ) : null}
          </div>
        </div>
      </div>
      {label ? (
        <div style={{position: 'absolute', left: '50%', bottom: -56, transform: 'translateX(-50%)', whiteSpace: 'nowrap', fontFamily: fontSans, color: palette.secondary, fontSize: 18, fontWeight: 700}}>{label}</div>
      ) : null}
    </div>
  );
};
