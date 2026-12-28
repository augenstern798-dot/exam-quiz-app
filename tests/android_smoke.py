"""Run only in the disposable Actions emulator. Use Android UI, not app internals."""
import os
import re
import subprocess
import time
import xml.etree.ElementTree as ET
from pathlib import Path


def adb(*args):
    return subprocess.check_output(["adb", *map(str, args)], timeout=40)


def capture(name):
    dest = Path("android-screens")
    dest.mkdir(exist_ok=True)
    (dest / f"{name}.png").write_bytes(adb("exec-out", "screencap", "-p"))


def find(label, timeout=35):
    until = time.monotonic() + timeout
    seen = []
    while time.monotonic() < until:
        raw = adb("exec-out", "uiautomator", "dump", "/dev/tty").decode("utf-8", "replace")
        if "<hierarchy" not in raw or "</hierarchy>" not in raw:
            time.sleep(1)
            continue
        xml = raw[raw.index("<hierarchy"):raw.index("</hierarchy>") + len("</hierarchy>")]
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
        time.sleep(1)
    raise AssertionError(f"Missing {label}. Visible controls: {seen[:35]}")


def tap(label):
    adb("shell", "input", "tap", *find(label))


def back():
    adb("shell", "input", "keyevent", "KEYCODE_BACK")


def main():
    if adb("shell", "getprop", "ro.kernel.qemu").strip() != b"1":
        raise RuntimeError("This test requires a disposable emulator")
    adb("install", "-r", os.environ["APK"])
    adb("shell", "am", "start", "-W", "-n", "com.xidian.examquiz/.MainActivity")
    find("财务会计", 75)
    capture("01-courses")
    tap("财务会计")
    find("按章节")
    capture("02-subject")
    tap("开始练习")
    find("答题卡")
    capture("03-practice")
    tap("下一题")
    find("上一题")
    back()
    find("继续练习")
    tap("整套模考")
    tap("开始模考")
    find("答题卡")
    back()
    find("继续作答")
    capture("04-paused")
    back()
    find("按章节")
    back()
    find("我的科目")
    print("Verified Android Back, course hierarchy and automatic pause", flush=True)


if __name__ == "__main__":
    try:
        main()
    except Exception:
        capture("failure")
        print(adb("logcat", "-d", "-t", "80").decode("utf-8", "replace"))
        raise
