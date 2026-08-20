export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const DURATION = 35 * FPS;

export const shots = [
  {id: 'S01', label: '不是聊天套壳', from: 0, duration: 135},
  {id: 'S02', label: 'Android 运行栈拆解', from: 120, duration: 240},
  {id: 'S03', label: '环境安装', from: 345, duration: 255},
  {id: 'S04', label: '启动 Harness', from: 585, duration: 210},
  {id: 'S05', label: 'Agent 能力链', from: 780, duration: 195},
  {id: 'S06', label: 'Beta 结尾卡', from: 960, duration: 90},
] as const;

export const narration = [
  {
    file: 'narration-01.mp3',
    from: 18,
    to: 105,
    text: '不是把聊天窗口搬到手机。',
  },
  {
    file: 'narration-02.mp3',
    from: 132,
    to: 348,
    text: 'DSHA，把 proot、Ubuntu、Node.js 和 DeepSeek Harness，装进一部安卓设备。',
  },
  {
    file: 'narration-03.mp3',
    from: 360,
    to: 590,
    text: '无需 Root，也无需 Termux。环境安装、镜像测速和更新，在一个应用里完成。',
  },
  {
    file: 'narration-04.mp3',
    from: 608,
    to: 760,
    text: '启动 Web UI，直接进入 Harness。',
  },
  {
    file: 'narration-05.mp3',
    from: 780,
    to: 945,
    text: '插件、工作区与设备 Shell，让 Agent 在手机上行动。',
  },
  {
    file: 'narration-06.mp3',
    from: 945,
    to: 1050,
    text: 'DSHA Beta，现已开放测试。',
  },
] as const;

export const getShotAt = (frame: number) => {
  for (let index = shots.length - 1; index >= 0; index -= 1) {
    if (frame >= shots[index].from) return shots[index];
  }
  return shots[0];
};
