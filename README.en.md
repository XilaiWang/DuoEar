[简体中文](README.md) · **English**

<h1 align="center"><img src="docs/images/duoear.png" width="52" align="absmiddle" alt=""> DuoEar</h1>

<p align="center">
  <strong>One pair of headphones. Two audio sources.</strong><br>
  Keep the main event in stereo and follow the other in just one ear. Adjust each volume separately.<br>
  Use two Mac apps, or listen to your Mac on the left and a USB-connected iPhone on the right.
</p>

<p align="center">
  <strong><a href="https://xilaiwang.github.io/DuoEar/en.html#auto">Two commentators · 12s demo</a></strong> · <a href="https://xilaiwang.github.io/DuoEar/en.html#daily">A lecture and a phone clip</a><br>
  Put on headphones, turn down the volume and select <strong>12s demo</strong> or <strong>Play demo</strong>. No installation needed.
</p>

<p align="center">
  <a href="https://xilaiwang.github.io/DuoEar/en.html#listen"><img src="docs/images/listen-en.svg" width="124" alt="Try chimes and waves on headphones"></a>
  <a href="https://xilaiwang.github.io/DuoEar/en.html#download"><img src="docs/images/download-en.svg" width="168" alt="Check Mac compatibility and download"></a><br>
  Apple silicon · macOS 26.0+ · Stereo Bluetooth headphones<br>
  Free · 1.6 MB · Notarized by Apple · App in Chinese
</p>

## Two games. Which one do you mute?

Eight seconds on the shot clock. Your soccer team breaks away. Turn down the basketball and both voices still compete in your left ear. Move basketball to the right ear only. Now you can follow the soccer commentary and glance over when you hear the shot go in.

**[Compare the two voices yourself](https://xilaiwang.github.io/DuoEar/en.html#commentary)** · Listen for both voices in your left ear. Select **DuoEar**. Where did the basketball commentator go?

<p align="center">
  <a href="https://xilaiwang.github.io/DuoEar/en.html#matches"><img src="docs/images/compare-en.png" width="720" alt="Try two matches. Both games start in both ears. With DuoEar, soccer stays in both ears and basketball moves to the right ear only."></a><br>
  <strong><a href="https://xilaiwang.github.io/DuoEar/en.html#matches">Try whistles and dribbles</a></strong> · The whistle stays in both ears. The dribbles move to the right.
</p>

Your Mac can already mix two apps. You could also listen to your phone in one earbud and use the Mac speakers. In a library or on a train, DuoEar keeps both sources in your headphones so others can enjoy the quiet.

## What would you like to hear?

The web demo plays samples, including original synthetic voices. It never captures device audio. In DuoEar mode, hold **Default mix** to compare and release to hear your setup again.

| When you want to… | Try this setup |
| --- | --- |
| [Check a clip on your phone during a lecture](https://xilaiwang.github.io/DuoEar/en.html#class) | Keep the lecture on the left and the clip on the right. |
| [Follow a stream without losing track of footsteps in a game](https://xilaiwang.github.io/DuoEar/en.html#gaming) | Keep the game in stereo and the stream quiet on the left. USB and Bluetooth can add latency. |
| [Share one pair on a train](https://xilaiwang.github.io/DuoEar/en.html#sharing) | Take one earbud each. Hear a movie on the left and a podcast on the right. Pause other players first. Some apps can play directly. |
| [Listen to rain without missing messages](https://xilaiwang.github.io/DuoEar/en.html#focus) | Rain in both ears and a chat app’s alerts on the right. System notifications may bypass the app. |

[Compare chimes and waves](https://xilaiwang.github.io/DuoEar/en.html#compare) · [Check left and right](https://xilaiwang.github.io/DuoEar/en.html#check) · [Illustrated setup](docs/USAGE.en.md)

## How do I connect my sources?

Pair your headphones with the Mac. Lower the volume and pause private audio.

- **Two commentators.** Play each game in a separate Mac app. Tabs in one browser share a source. In **完整** (Full) mode, choose the soccer app and click **添加应用** (Add app) for basketball. Connect soccer to both ears and basketball to the right only. Turn basketball down.
- **A lecture and a clip.** Keep your iPhone connected to the Mac by USB data cable. No phone app needed. Enable the phone in Audio MIDI Setup. In **简洁** (Simple) mode, connect your Mac to the left ear and your phone to the right.

Drag from the inner edge of a source card to an ear. Check **将采集** (Planned capture) before starting. Both ears preserve stereo. One ear gets both channels combined. [Follow the illustrated steps](docs/USAGE.en.md)

<p align="center">
  <a href="https://xilaiwang.github.io/DuoEar/en.html#listen"><img src="docs/images/routing.gif" width="520" alt="DuoEar with simulated devices and pointer movements. Tap to open the web demo."></a><br>
  App preview with simulated devices and pointer movements. Tap the animation to try the web demo.
</p>

## Download for Mac

Open **About This Mac**. You need **Apple silicon (M1 onward or A18 Pro) and macOS 26.0 or later**. This build won’t run on Intel Macs.

For split listening, use stereo Bluetooth headphones. AirPods are optional. We tested an M3 MacBook Air with AirPods Pro. Other devices haven’t been individually verified. [Check Mac models, headphones and USB input](docs/USAGE.en.md)

> **Using two iPhones at once is experimental and can cause audio dropouts.** Both short tests failed. The two-hour run was skipped. Start with two Mac apps or a Mac and one iPhone.

**[Download DuoEar 0.23.3 Beta for free · ZIP](https://github.com/XilaiWang/DuoEar/releases/download/v0.23.3-beta.1/DuoEar-0.23.3-macOS-arm64.zip)** · [Checksums](https://github.com/XilaiWang/DuoEar/releases/download/v0.23.3-beta.1/SHA256SUMS) · [Install or update](docs/QUICKSTART.md)

[Build 46](https://github.com/XilaiWang/DuoEar/releases/tag/v0.23.3-beta.1), about 1.6 MB. Signed with Developer ID and notarized by Apple. Chinese interface with an English guide. Verify the ZIP, unzip it in Finder and drag DuoEar to Applications. On your phone? [Copy the download page link](https://xilaiwang.github.io/DuoEar/en.html#download) to open on your Mac later.

## Does it record what I hear?

DuoEar processes audio on your Mac without saving or uploading recordings. It needs system audio recording permission for Mac playback. Adding an iPhone requires microphone permission to read USB audio.

Muting, cutting cables or closing the window can leave capture running. Pause your players and choose **停止采集** or **停止采集与分流** (Stop capture).

**Switching devices or stopping routing can send audio back to speakers.** Strict protection mutes built-in speakers and leaves them muted after quitting. It doesn’t cover external speakers, displays, phones or other apps playing directly. [Privacy and permissions](docs/PRIVACY.md)

[Illustrated setup](docs/USAGE.en.md) · [English guide](docs/QUICKSTART.md) · [Troubleshooting](SUPPORT.md) · [Feedback](https://github.com/XilaiWang/DuoEar/issues/new/choose) · [Private security reports](SECURITY.md)

Free for personal use and internal use by organizations. This repository provides downloads and documentation. Rights to DuoEar’s original source and redistribution are reserved. See the [binary license](LICENSE) and [third-party notices](Licenses/NOTICE.md).
