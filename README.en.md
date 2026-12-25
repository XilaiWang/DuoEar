[简体中文](README.md) · **English**

# DuoEar · Two devices. One pair of earbuds.

**Hear your Mac in your left ear and your iPhone in your right, at the same time.** Drag a cable to hear either source in stereo, or mix both and set their volumes separately.

**[Put on headphones and try it](https://xilaiwang.github.io/DuoEar/en.html#listen)** · [Check compatibility and download](https://xilaiwang.github.io/DuoEar/en.html#download)

Turn the volume down and press **Play demo**. Hear **chimes on the left and waves on the right**. Swap sides or swipe across one cable to cut it. No installation or audio capture.

<p align="center">
  <a href="https://xilaiwang.github.io/DuoEar/en.html#listen"><img src="docs/images/routing.gif" width="540" alt="The DuoEar app interface with simulated devices and pointer movements. Click to open the interactive audio demo."></a>
</p>

Pair your Bluetooth headphones with your Mac. To add your iPhone, connect it to the Mac with **one USB data cable**, enable USB audio and leave it plugged in. Nothing to install on the phone. **Two Mac apps work without a phone or cable.**

## What would you put in the other ear?

- **A classmate sends a clip during a live lecture.** You’re in the library. Keep the lecture on the left and play the clip on the right without switching your earbuds between devices.
- **Your game starts before the stream ends.** Keep your iPhone game in stereo and send quiet commentary from your Mac to one ear. USB and Bluetooth can add latency. Try it before playing a game where timing matters.
- **Two matches kick off at once.** Keep the one you’re watching in stereo. Send the other to your right ear at a lower volume and glance over when the crowd roars. Use two separate apps. Tabs in one browser share a source.
- **Two people on a train, one pair of earbuds.** Take the left for a movie on your Mac and offer the right for a podcast on your iPhone. Each ear gets both channels of its own source mixed down to mono. Pause other audio before sharing.

## Download for Mac

Open **About This Mac**. You need **Apple silicon (M1 onward or A18 Pro) and macOS 26.0 or later**. This build won’t run on Intel Macs.

For split listening, use stereo Bluetooth headphones. AirPods are optional. We tested an M3 MacBook Air with AirPods Pro. Other devices haven’t been individually verified. [Check Mac models, headphones and USB input](docs/USAGE.en.md)

> **Using two iPhones at once is experimental and can cause audio dropouts.** Both short tests failed. The two-hour run was skipped. Start with two Mac apps or a Mac and one iPhone.

**[Download DuoEar 0.23.3 Beta for free · ZIP](https://github.com/XilaiWang/DuoEar/releases/download/v0.23.3-beta.1/DuoEar-0.23.3-macOS-arm64.zip)** · [Checksums](https://github.com/XilaiWang/DuoEar/releases/download/v0.23.3-beta.1/SHA256SUMS) · [Install or update](docs/QUICKSTART.md)

[Build 46](https://github.com/XilaiWang/DuoEar/releases/tag/v0.23.3-beta.1), about 1.6 MB. Signed with Developer ID and notarized by Apple. Chinese interface with an English guide. Verify the ZIP, unzip it in Finder and drag DuoEar to Applications.

## Does it record what I hear?

DuoEar processes audio on your Mac without saving or uploading recordings. It needs system audio recording permission for Mac playback. Adding an iPhone requires microphone permission to read USB audio.

Muting, cutting cables or closing the window can leave capture running. Pause your players and choose **停止采集** or **停止采集与分流** (Stop capture). Strict protection mutes built-in speakers and leaves them muted after quitting. It doesn’t cover external speakers or other apps playing directly. [Privacy and permissions](docs/PRIVACY.md)

[Illustrated setup](docs/USAGE.en.md) · [English guide](docs/QUICKSTART.md) · [Troubleshooting](SUPPORT.md) · [Feedback](https://github.com/XilaiWang/DuoEar/issues/new/choose) · [Private security reports](SECURITY.md)

Free for personal use and internal use by organizations. This repository provides downloads and documentation. Rights to DuoEar’s original source and redistribution are reserved. See the [binary license](LICENSE) and [third-party notices](Licenses/NOTICE.md).
