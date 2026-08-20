from __future__ import annotations

import math
import random
import wave
from pathlib import Path


SAMPLE_RATE = 48_000


def envelope(index: int, length: int, attack: float = 0.02, release: float = 0.25) -> float:
    position = index / max(1, length - 1)
    attack_gain = min(1.0, position / max(attack, 0.001))
    release_gain = min(1.0, (1.0 - position) / max(release, 0.001))
    return max(0.0, min(attack_gain, release_gain))


def write_tone(name: str, duration: float, frequencies: tuple[float, ...], volume: float) -> None:
    output = Path("public/audio")
    output.mkdir(parents=True, exist_ok=True)
    length = int(SAMPLE_RATE * duration)
    random.seed(name)
    with wave.open(str(output / name), "w") as target:
        target.setnchannels(2)
        target.setsampwidth(2)
        target.setframerate(SAMPLE_RATE)
        frames = bytearray()
        for index in range(length):
            t = index / SAMPLE_RATE
            tone = sum(math.sin(2 * math.pi * frequency * t) for frequency in frequencies)
            tone /= max(1, len(frequencies))
            noise = (random.random() * 2 - 1) * 0.025
            sample = (tone + noise) * envelope(index, length) * volume
            value = int(max(-1.0, min(1.0, sample)) * 32767)
            frames.extend(value.to_bytes(2, "little", signed=True) * 2)
        target.writeframes(frames)


def write_bed() -> None:
    output = Path("public/audio")
    output.mkdir(parents=True, exist_ok=True)
    duration = 35.0
    length = int(SAMPLE_RATE * duration)
    with wave.open(str(output / "bed.wav"), "w") as target:
        target.setnchannels(2)
        target.setsampwidth(2)
        target.setframerate(SAMPLE_RATE)
        frames = bytearray()
        for index in range(length):
            t = index / SAMPLE_RATE
            pulse = 0.5 + 0.5 * math.sin(2 * math.pi * 0.22 * t)
            tone = (
                math.sin(2 * math.pi * 55.0 * t) * 0.55
                + math.sin(2 * math.pi * 82.5 * t) * 0.25
                + math.sin(2 * math.pi * 110.0 * t) * 0.12
            )
            fade = min(1.0, t / 1.5, (duration - t) / 2.0)
            sample = tone * (0.035 + 0.012 * pulse) * max(0.0, fade)
            value = int(max(-1.0, min(1.0, sample)) * 32767)
            frames.extend(value.to_bytes(2, "little", signed=True) * 2)
        target.writeframes(frames)


write_bed()
write_tone("impact.wav", 0.90, (55.0, 82.5), 0.55)
write_tone("layer.wav", 0.32, (440.0, 660.0), 0.20)
write_tone("transition.wav", 0.55, (180.0, 270.0), 0.24)
write_tone("success.wav", 0.82, (523.25, 659.25, 783.99), 0.22)
print("Generated procedural review sound effects.")
