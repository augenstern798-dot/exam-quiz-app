"""Run only in the disposable Actions emulator. Use Android UI, not app internals."""
import os
import re
import subprocess
import time
import xml.etree.ElementTree as ET
from contextlib import suppress
from pathlib import Path


def adb(*args):
    return subprocess.check_output(["adb", "-e", *map(str, args)], timeout=45)


def capture(name):
    dest = Path("android-screens")
    dest.mkdir(exist_ok=True)
    (dest / f"{name}.png").write_bytes(adb("exec-out", "screencap", "-p"))


def find(label, timeout=35):
    until = time.monotonic() + timeout
    seen = []
    while time.monotonic() < until:
        # exec-out does not allocate a terminal. Use a file on the disposable
        # emulator so the XML is separate from UIAutomator's own messages.
        path = "/data/local/tmp/quiz-screen.xml"
        status = adb("shell", "uiautomator", "dump", path)
        if b"dumped to" not in status:
            print(status.decode("utf-8", "replace"), flush=True)
            time.sleep(1)
            continue
        xml = adb("exec-out", "cat", path)
        seen = []
        for node in ET.fromstring(xml).iter("node"):
            attrs = node.attrib
            text = (attrs.get("text", "") + " " + attrs.get("content-desc", "")).strip()
            if text:
                seen.append(text)
            if label in text and attrs.get("enabled") == "true":
                left, top, right, bottom = map(int, re.findall(r"\d+", attrs["bounds"]))
                if right > left and bottom > top:
                    print("Found", label, attrs["bounds"], flush=True)
                    return (left + right) // 2, (top + bottom) // 2
        print("Waiting for", label, seen[:8], flush=True)
        time.sleep(1)
    raise AssertionError(f"Missing {label}. Visible controls: {seen[:35]}")


def tap(label, *, screenshot=None, timeout=35):
    center = find(label, timeout)
    if screenshot:
        capture(screenshot)
    adb("shell", "input", "tap", *center)


def back():
    adb("shell", "input", "keyevent", "KEYCODE_BACK")


def main():
    if adb("shell", "getprop", "ro.kernel.qemu").strip() != b"1":
        raise RuntimeError("This test requires a disposable emulator")
    # Use a 360 dp phone layout and leave headroom for software rendering.
    adb("shell", "wm", "size", "720x1560")
    adb("shell", "wm", "density", "320")
    print(adb("install", "-r", os.environ["APK"]).decode(), flush=True)
    print(adb("shell", "am", "start", "-W", "-n", "com.xidian.examquiz/.MainActivity").decode(), flush=True)
    tap("财务会计", screenshot="01-courses", timeout=75)
    tap("开始练习", screenshot="02-subject")
    tap("答题卡", screenshot="03-practice")
    find("字号")
    capture("05-sheet")
    back()
    tap("下一题")
    find("上一题")
    back()
    tap("继续练习")
    find("上一题")
    tap("返回")
    tap("整套模考")
    tap("开始模考")
    tap("筹资活动")
    tap("下一题")
    find("上一题")
    back()
    tap("继续作答", screenshot="04-paused")
    find("已答 1 / 30")
    find("上一题")  # Enabled only when the saved question index is restored.
    back()
    find("继续作答")
    back()
    find("按章节")
    back()
    tap("继续模考", screenshot="06-resume")
    find("已答 1 / 30")
    find("上一题")
    back()
    find("继续作答")
    print("Verified sheet dismissal, app bar, system Back, pause and resume from home", flush=True)


if __name__ == "__main__":
    try:
        main()
    except Exception:
        with suppress(subprocess.SubprocessError):
            capture("failure")
        with suppress(subprocess.SubprocessError):
            print(adb("logcat", "-d", "-t", "120").decode("utf-8", "replace"))
        raise
