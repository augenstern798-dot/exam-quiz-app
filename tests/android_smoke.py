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


def tap(label):
    adb("shell", "input", "tap", *find(label))


def back():
    adb("shell", "input", "keyevent", "KEYCODE_BACK")


def main():
    if adb("shell", "getprop", "ro.kernel.qemu").strip() != b"1":
        raise RuntimeError("This test requires a disposable emulator")
    print(adb("install", "-r", os.environ["APK"]).decode(), flush=True)
    print(adb("shell", "am", "start", "-W", "-n", "com.xidian.examquiz/.MainActivity").decode(), flush=True)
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
        with suppress(subprocess.SubprocessError):
            capture("failure")
        with suppress(subprocess.SubprocessError):
            print(adb("logcat", "-d", "-t", "120").decode("utf-8", "replace"))
        raise
