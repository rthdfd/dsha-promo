from __future__ import annotations

import asyncio
from pathlib import Path

import edge_tts


VOICE = "zh-CN-XiaoxiaoNeural"
RATE = "+8%"
PITCH = "-2Hz"

LINES = {
    "narration-01.mp3": "不是把聊天窗口搬到手机。",
    "narration-02.mp3": "DSHA，把 proot、Ubuntu、Node.js 和 DeepSeek Harness，装进一部安卓设备。",
    "narration-03.mp3": "无需 Root，也无需 Termux。环境安装、镜像测速和更新，在一个应用里完成。",
    "narration-04.mp3": "启动 Web UI，直接进入 Harness。",
    "narration-05.mp3": "插件、工作区与设备 Shell，让 Agent 在手机上行动。",
    "narration-06.mp3": "DSHA Beta，现已开放测试。",
}


async def generate() -> None:
    output = Path("public/audio")
    output.mkdir(parents=True, exist_ok=True)
    for filename, text in LINES.items():
        target = output / filename
        communicate = edge_tts.Communicate(
            text=text,
            voice=VOICE,
            rate=RATE,
            pitch=PITCH,
        )
        await communicate.save(str(target))
        print(f"Generated {target}")


if __name__ == "__main__":
    asyncio.run(generate())
