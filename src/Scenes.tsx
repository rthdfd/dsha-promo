import React from 'react';
import {
  Bot,
  Box,
  Boxes,
  Braces,
  Check,
  CircleOff,
  Cpu,
  FolderOpen,
  Gauge,
  Network,
  PackageCheck,
  Play,
  Server,
  ShieldCheck,
  Smartphone,
  Terminal,
} from 'lucide-react';
import {
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {PhoneFrame} from './PhoneFrame';
import {SceneShell} from './SceneShell';
import {cardStyle, fontMono, fontSans, palette} from './theme';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const BlueprintTag: React.FC<{children: React.ReactNode; tone?: 'blue' | 'green' | 'neutral'}> = ({
  children,
  tone = 'neutral',
}) => {
  const color = tone === 'blue' ? palette.accent : tone === 'green' ? palette.ok : palette.secondary;
  const background = tone === 'blue' ? palette.accentDim : tone === 'green' ? palette.okDim : palette.raised;
  return (
    <span style={{display: 'inline-flex', alignItems: 'center', height: 38, padding: '0 14px', borderRadius: 9, border: `1px solid ${tone === 'neutral' ? palette.line : color}55`, background, color, fontFamily: fontMono, fontSize: 16, fontWeight: 800}}>
      {children}
    </span>
  );
};

const FeatureRow: React.FC<{
  icon: React.ComponentType<{size?: number; color?: string}>;
  title: string;
  detail: string;
  delay?: number;
}> = ({icon: Icon, title, detail, delay = 0}) => {
  const frame = useCurrentFrame();
  const progress = spring({frame: frame - delay, fps: 30, config: {damping: 18, stiffness: 150}});
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '18px 20px', ...cardStyle, opacity: progress, transform: `translateX(${(1 - progress) * 38}px)`}}>
      <div style={{width: 54, height: 54, flex: '0 0 auto', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', color: palette.accent, background: palette.accentDim}}>
        <Icon size={28} color={palette.accent} />
      </div>
      <div>
        <div style={{fontSize: 23, fontWeight: 800}}>{title}</div>
        <div style={{fontSize: 17, color: palette.muted, marginTop: 4}}>{detail}</div>
      </div>
    </div>
  );
};

export const SceneOpening: React.FC = () => {
  const frame = useCurrentFrame();
  const strike = interpolate(frame, [32, 58], [0, 1], clamp);
  const reveal = spring({frame: frame - 58, fps: 30, config: {damping: 16, stiffness: 115}});

  return (
    <SceneShell dark>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{width: 570, height: 430, borderRadius: 34, border: `1px solid ${palette.darkLine}`, background: palette.darkRaised, padding: 38, transform: `translateX(${interpolate(reveal, [0, 1], [0, -330])}px) scale(${interpolate(reveal, [0, 1], [1, 0.83])})`, opacity: interpolate(reveal, [0, 1], [1, 0.32])}}>
          <div style={{fontFamily: fontMono, color: '#8290A3', fontSize: 16}}>GENERIC AI CHAT</div>
          <div style={{marginTop: 28, height: 72, borderRadius: 16, background: '#222D3B'}} />
          <div style={{marginTop: 18, height: 110, borderRadius: 16, border: `1px solid ${palette.darkLine}`}} />
          <div style={{marginTop: 18, height: 58, borderRadius: 16, background: '#222D3B'}} />
          <div style={{position: 'absolute', left: 42, right: 42, top: 215, height: 8, borderRadius: 8, background: palette.err, transform: `rotate(-24deg) scaleX(${strike})`, transformOrigin: 'center'}} />
        </div>
        <div style={{position: 'absolute', left: 830, right: 110, opacity: reveal, transform: `translateX(${(1 - reveal) * 90}px)`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
            <Img src={staticFile('logo.png')} style={{width: 112, height: 112, borderRadius: 26}} />
            <div>
              <div style={{fontFamily: fontMono, color: '#7DA7F4', fontSize: 22, fontWeight: 800}}>DSHA · BETA</div>
              <div style={{fontFamily: fontSans, fontSize: 74, lineHeight: 1.03, fontWeight: 900, marginTop: 8}}>不是聊天套壳</div>
            </div>
          </div>
          <div style={{fontFamily: fontSans, fontSize: 34, lineHeight: 1.5, color: '#AAB6C7', marginTop: 28}}>它把一套完整的 Agent 运行环境，<br />展开在 Android 内部。</div>
        </div>
      </div>
    </SceneShell>
  );
};

const stackLayers = [
  {name: 'DeepSeek Harness', detail: 'Agent runtime · Web UI :3080', color: '#2F9E64', icon: Bot},
  {name: 'Node.js 24 + pnpm', detail: 'arm64 runtime', color: '#3D6FD4', icon: Braces},
  {name: 'Ubuntu 24.04', detail: 'arm64 rootfs', color: '#C48A1A', icon: Server},
  {name: 'proot', detail: 'userspace Linux boundary', color: '#7A5AB8', icon: Box},
  {name: 'Android', detail: 'host device · no root', color: '#4A5568', icon: Smartphone},
] as const;

export const SceneStack: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <SceneShell kicker="SYSTEM CUTAWAY / 01" title="一部手机，展开五层运行栈">
      <div style={{position: 'absolute', left: 105, right: 105, top: 286, bottom: 102, display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: 70}}>
        <div style={{position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 15}}>
          {stackLayers.map((layer, index) => {
            const Icon = layer.icon;
            const progress = spring({frame: frame - 18 - index * 15, fps, config: {damping: 17, stiffness: 115}});
            const offset = (2 - index) * 13;
            return (
              <div key={layer.name} style={{height: 94, display: 'flex', alignItems: 'center', gap: 20, padding: '0 24px', borderRadius: 18, background: palette.card, border: `1px solid ${layer.color}66`, borderLeft: `7px solid ${layer.color}`, boxShadow: `0 14px 35px ${layer.color}13`, opacity: progress, transform: `translateX(${(1 - progress) * -80 + offset}px)`}}>
                <div style={{width: 54, height: 54, borderRadius: 14, background: `${layer.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icon size={29} color={layer.color} /></div>
                <div style={{flex: 1}}><div style={{fontFamily: fontSans, fontWeight: 850, fontSize: 25}}>{layer.name}</div><div style={{fontFamily: fontMono, color: palette.muted, fontSize: 15, marginTop: 4}}>{layer.detail}</div></div>
                <span style={{fontFamily: fontMono, color: layer.color, fontSize: 15}}>L{5 - index}</span>
              </div>
            );
          })}
        </div>
        <div style={{display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
          <div style={{...cardStyle, padding: 30}}>
            <div style={{fontFamily: fontMono, color: palette.muted, fontSize: 15}}>BOOT CONTRACT</div>
            <div style={{marginTop: 20, display: 'grid', gap: 12}}>
              {['rootfs ready', 'node runtime ready', 'dsh web :3080', 'device bridge :3090'].map((item, index) => {
                const visible = frame > 88 + index * 18;
                return <div key={item} style={{height: 56, display: 'flex', alignItems: 'center', gap: 13, padding: '0 14px', borderRadius: 11, background: visible ? palette.okDim : palette.raised, color: visible ? palette.ok : palette.muted, fontFamily: fontMono, fontSize: 17}}><span style={{width: 25, height: 25, borderRadius: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', background: visible ? palette.ok : palette.inset, color: palette.white}}>{visible ? <Check size={16} /> : index + 1}</span>{item}</div>;
              })}
            </div>
          </div>
          <div style={{display: 'flex', gap: 12, marginTop: 20}}><BlueprintTag tone="green">NO ROOT</BlueprintTag><BlueprintTag tone="blue">NO TERMUX</BlueprintTag><BlueprintTag>ARM64</BlueprintTag></div>
        </div>
      </div>
    </SceneShell>
  );
};

export const SceneInstall: React.FC<{review: boolean}> = ({review}) => (
  <SceneShell kicker="REAL WORKFLOW / 02" title="环境安装，不再从终端起步">
    <div style={{position: 'absolute', left: 130, top: 230, transform: 'scale(0.72)', transformOrigin: 'top left'}}><PhoneFrame kind="install" review={review} width={500} label="录屏 01 · 安装流程" /></div>
    <div style={{position: 'absolute', left: 890, right: 120, top: 300, display: 'grid', gap: 16}}>
      <FeatureRow icon={Boxes} title="六步安装" detail="rootfs、apt、Node.js、pnpm、Harness、安全补丁" delay={10} />
      <FeatureRow icon={Gauge} title="多源测速" detail="并行测试多个镜像，选择真实可用的下载源" delay={28} />
      <FeatureRow icon={PackageCheck} title="可单独重装 / 更新" detail="不必每次清空整套 Linux 环境" delay={46} />
      <div style={{display: 'flex', gap: 13, marginTop: 10}}><BlueprintTag tone="green"><CircleOff size={16} style={{marginRight: 8}} />ROOT</BlueprintTag><BlueprintTag tone="blue"><CircleOff size={16} style={{marginRight: 8}} />TERMUX</BlueprintTag></div>
    </div>
  </SceneShell>
);

export const SceneLaunch: React.FC<{review: boolean}> = ({review}) => {
  const frame = useCurrentFrame();
  const kind = frame < 72 ? 'launch' : 'webui';
  const ready = frame >= 72;
  return (
    <SceneShell dark kicker="LOCAL RUNTIME / 03" title="启动，然后直接进入 Harness">
      <div style={{position: 'absolute', left: 160, top: 166, transform: 'scale(0.76)', transformOrigin: 'top left'}}><PhoneFrame kind={kind} review={review} width={500} label={ready ? '录屏 03 · Web UI' : '录屏 02 · 启动'} /></div>
      <div style={{position: 'absolute', left: 900, right: 110, top: 315, color: palette.white}}>
        <div style={{fontFamily: fontMono, fontSize: 17, color: '#8290A3'}}>LOOPBACK PIPELINE</div>
        <div style={{marginTop: 25, display: 'flex', alignItems: 'center', gap: 13}}>
          {[{name: 'DSHA', icon: Play}, {name: ':3080', icon: Network}, {name: 'Web UI', icon: Bot}].map(({name, icon: Icon}, index) => <React.Fragment key={name}><div style={{width: 170, height: 104, borderRadius: 18, border: `1px solid ${ready && index > 0 ? '#2F9E64' : palette.darkLine}`, background: palette.darkRaised, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 9}}><Icon size={27} color={ready && index > 0 ? '#7ED6A2' : '#7DA7F4'} /><span style={{fontFamily: fontMono, fontSize: 18}}>{name}</span></div>{index < 2 ? <span style={{fontFamily: fontMono, color: ready ? '#7ED6A2' : '#536173', fontSize: 28}}>→</span> : null}</React.Fragment>)}
        </div>
        <div style={{marginTop: 28, padding: 24, borderRadius: 18, border: `1px solid ${palette.darkLine}`, background: '#141D28'}}><div style={{display: 'flex', alignItems: 'center', gap: 12, fontSize: 22, fontWeight: 800}}><ShieldCheck size={27} color="#7ED6A2" />只监听本机回环地址</div><div style={{marginTop: 11, color: '#8D9AAF', fontSize: 18}}>无需跳转到外部服务，在应用内预览与控制 Web UI。</div></div>
      </div>
    </SceneShell>
  );
};

export const SceneCapabilities: React.FC<{review: boolean}> = ({review}) => {
  const frame = useCurrentFrame();
  const phase = Math.min(2, Math.floor(frame / 65));
  const kinds = ['terminal', 'plugins', 'workspace'] as const;
  const labels = ['录屏 04 · 终端', '录屏 05 · 插件', '录屏 06 · 工作区'];
  return (
    <SceneShell kicker="AGENT I/O / 04" title="不只回答，也能在手机上行动">
      <div style={{position: 'absolute', left: 120, top: 236, transform: 'scale(0.67)', transformOrigin: 'top left'}}><PhoneFrame kind={kinds[phase]} review={review} width={500} label={labels[phase]} /></div>
      <div style={{position: 'absolute', left: 800, right: 110, top: 300}}>
        <div style={{display: 'flex', alignItems: 'stretch', gap: 12}}>
          {[{name: 'Harness', note: 'Agent', icon: Bot}, {name: ':3090', note: 'Bridge', icon: Network}, {name: 'Shizuku', note: 'Permission', icon: ShieldCheck}, {name: 'Android', note: 'Device', icon: Smartphone}].map(({name, note, icon: Icon}, index) => {
            const active = frame > index * 24 + 10;
            return <React.Fragment key={name}><div style={{flex: 1, minWidth: 0, padding: '22px 12px', borderRadius: 18, background: active ? palette.card : palette.raised, border: `1px solid ${active ? '#B8C9EA' : palette.line}`, textAlign: 'center', boxShadow: active ? '0 16px 38px rgba(61,111,212,0.08)' : 'none'}}><Icon size={29} color={active ? palette.accent : palette.muted} /><div style={{fontFamily: fontMono, fontWeight: 800, fontSize: 17, marginTop: 12}}>{name}</div><div style={{fontFamily: fontSans, color: palette.muted, fontSize: 14, marginTop: 4}}>{note}</div></div>{index < 3 ? <div style={{display: 'flex', alignItems: 'center', color: active ? palette.accent : palette.lineStrong, fontFamily: fontMono, fontSize: 25}}>→</div> : null}</React.Fragment>;
          })}
        </div>
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14, marginTop: 24}}>
          {[{name: '终端', detail: 'Ubuntu · proot', icon: Terminal}, {name: '插件', detail: '扩展 Agent 能力', icon: Cpu}, {name: '工作区', detail: '文件与对话数据', icon: FolderOpen}].map(({name, detail, icon: Icon}, index) => <div key={name} style={{padding: 20, borderRadius: 18, background: phase === index ? palette.accentDim : palette.card, border: `1px solid ${phase === index ? '#9EB7E5' : palette.line}`}}><Icon size={25} color={phase === index ? palette.accent : palette.secondary} /><div style={{fontSize: 21, fontWeight: 850, marginTop: 12}}>{name}</div><div style={{fontSize: 15, color: palette.muted, marginTop: 5}}>{detail}</div></div>)}
        </div>
      </div>
    </SceneShell>
  );
};

export const SceneEnd: React.FC = () => {
  const frame = useCurrentFrame();
  const reveal = spring({frame: frame - 4, fps: 30, config: {damping: 16, stiffness: 120}});
  return (
    <SceneShell dark>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 70, opacity: reveal, transform: `scale(${0.94 + reveal * 0.06})`}}>
        <Img src={staticFile('logo.png')} style={{width: 228, height: 228, borderRadius: 50, boxShadow: '0 30px 70px rgba(0,0,0,0.35)'}} />
        <div style={{width: 830}}><div style={{fontFamily: fontMono, color: '#7DA7F4', fontSize: 22, fontWeight: 850, letterSpacing: 2}}>OPEN SOURCE · BETA TEST</div><div style={{fontFamily: fontSans, fontSize: 92, fontWeight: 900, marginTop: 10}}>DSHA</div><div style={{fontFamily: fontSans, color: '#B6C1D0', fontSize: 32, marginTop: 4}}>DeepSeek Harness 安卓启动器</div><div style={{display: 'flex', gap: 12, marginTop: 30}}><BlueprintTag tone="green">免 ROOT</BlueprintTag><BlueprintTag tone="blue">免 Termux</BlueprintTag><BlueprintTag>Android 8+</BlueprintTag><BlueprintTag>arm64</BlueprintTag></div><div style={{fontFamily: fontMono, color: '#8D9AAF', fontSize: 18, marginTop: 28}}>github.com/qiannianhuanxiang/DSHA</div></div>
        <div style={{width: 230, height: 230, borderRadius: 24, background: palette.white, padding: 14}}><Img src={staticFile('qr.svg')} style={{width: '100%', height: '100%'}} /></div>
      </div>
    </SceneShell>
  );
};
