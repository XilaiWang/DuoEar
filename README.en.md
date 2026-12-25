[简体中文](README.md) · **English**

<h1 align="center"><img src="docs/images/duoear.png" width="42" align="absmiddle" alt=""> DuoEar</h1>

<p align="center">
  <strong>One headset. Two sounds.</strong><br>
  A clip arrives during class. Keep your teacher on the left and your friend on the right.<br>
  Your headphones stay paired to your Mac. Split two Mac apps or add an iPhone over USB.
</p>

<p align="center">
  <a href="https://xilaiwang.github.io/DuoEar/en.html#daily"><img src="docs/images/listen-en.svg" width="122" alt="12s auto demo with a photography class and a friend's video"></a>
  <a href="https://xilaiwang.github.io/DuoEar/en.html#download"><img src="docs/images/download-en.svg" width="154" alt="Check compatibility and download"></a><br>
  Use headphones at low volume. Select <strong>12s auto</strong> on the page. No install needed.<br>
  Free Mac app · Apple silicon · macOS 26.0+ · Stereo Bluetooth headphones · Chinese interface
</p>

<p align="center">
  <a href="https://xilaiwang.github.io/DuoEar/en.html#daily"><img src="docs/images/compare-en.png" width="720" alt="Both ears hear both voices at first. DuoEar puts the teacher on the left and your friend on the right. Select the image to try it."></a>
</p>

## Switch devices twice for a ten-second clip?

You’re in the library following a live class. By the time you switch to your iPhone and back, the teacher has changed slides. And the person next to you can hear every word if you use your speakers.

Connect your iPhone to your Mac before class and keep both sounds in your headphones. Try the [class and clip demo](https://xilaiwang.github.io/DuoEar/en.html#daily). What changes four seconds in? Hold **Default mix** to hear both voices together again. Release to go back to the split.

## Why split sounds if my Mac can already mix them?

Eight seconds on the shot clock. Your soccer team breaks away. Even with basketball turned down, both commentators are still talking in both ears. Move basketball to the right ear only. Keep soccer in stereo and glance over when you hear the shot go in. You can set each volume separately.

| Choose a scene | Try this setup |
| --- | --- |
| [Two games. Which one do you mute?](https://xilaiwang.github.io/DuoEar/en.html#auto) | Hear soccer in both ears and basketball on the right. Two Mac apps are enough. |
| [A voice message arrives during a movie](https://xilaiwang.github.io/DuoEar/en.html#message) | Movie on the left, message on the right. Connect your iPhone by USB first. Playback depends on the app. This example covers recorded messages only. Calls have separate restrictions. |
| [Follow a stream without losing track of footsteps](https://xilaiwang.github.io/DuoEar/en.html#gaming) | Keep the game in stereo and the stream quiet on the left. USB and Bluetooth can add latency. |
| [Share one pair on a train](https://xilaiwang.github.io/DuoEar/en.html#sharing) | Take one earbud each. Hear a movie on the left and a podcast on the right. Pause other players first. Some apps can play directly. |
| [Listen to rain without missing a reply](https://xilaiwang.github.io/DuoEar/en.html#focus) | Rain in both ears and a chat app’s alerts on the right. System notifications may bypass the app. |

The web demo plays samples, including original synthetic voices. It never captures device audio. [Compare the commentators manually](https://xilaiwang.github.io/DuoEar/en.html#commentary) or [check your left and right channels](https://xilaiwang.github.io/DuoEar/en.html#check).

<details>
<summary>Sound effects</summary>

[Chimes and waves](https://xilaiwang.github.io/DuoEar/en.html#listen) · [Manual comparison](https://xilaiwang.github.io/DuoEar/en.html#compare) · [Chalk and birdsong](https://xilaiwang.github.io/DuoEar/en.html#class) · [Whistles and dribbles](https://xilaiwang.github.io/DuoEar/en.html#matches)

</details>

## Set it up on your Mac

Pause private audio, lower the volume and select your stereo Bluetooth headphones as the Mac output.

- **Class and clip · Two cables.** Enable your iPhone in Audio MIDI Setup. Keep the USB data cable connected. No phone app needed. In **简洁** (Simple) mode, connect Mac to the left and iPhone to the right.
- **Two games · Three cables.** Play each game in a separate Mac app. In **完整** (Full) mode, choose soccer and click **添加应用** (Add app) for basketball. Connect soccer to both ears and basketball to the right only. Turn basketball down.

Drag from the inner edge of a source card to an ear. Check **将采集** (Planned capture) before starting. Both ears preserve stereo. One ear gets both channels combined. [Follow the illustrated steps](docs/USAGE.en.md)

<p align="center">
  <a href="https://xilaiwang.github.io/DuoEar/en.html#daily"><img src="docs/images/routing.gif" width="520" alt="DuoEar cable controls with simulated devices and pointer movements. Tap to hear the class and clip."></a><br>
  App preview with simulated devices and pointer movements.
</p>

## Before you download

| Check | Mac app requirements |
| --- | --- |
| Computer | Open **About This Mac**. You need **Apple silicon (M1 onward or A18 Pro) and macOS 26.0 or later**. Intel Macs are unsupported. |
| Headphones | Use stereo Bluetooth headphones. AirPods are optional. Wired headphones work for the web demo only. |
| Sources | Two separate Mac apps work without a phone. Tabs in one browser share a source. An iPhone requires a USB data cable. |

We tested an M3 MacBook Air with AirPods Pro. Other devices haven’t been individually verified. [Check Mac models, headphones and USB input](docs/USAGE.en.md)

> **Using two iPhones at once is experimental and can cause audio dropouts.** Both short tests failed. The two-hour run was skipped. Start with two Mac apps or a Mac and one iPhone.

**[Download DuoEar 0.23.3 Beta for free · ZIP](https://github.com/XilaiWang/DuoEar/releases/download/v0.23.3-beta.1/DuoEar-0.23.3-macOS-arm64.zip)** · [Checksums](https://github.com/XilaiWang/DuoEar/releases/download/v0.23.3-beta.1/SHA256SUMS) · [Install or update](docs/QUICKSTART.md)

[Build 46](https://github.com/XilaiWang/DuoEar/releases/tag/v0.23.3-beta.1), about 1.6 MB. Signed with Developer ID and notarized by Apple. Chinese interface with an English guide. Verify the ZIP, unzip it in Finder and drag DuoEar to Applications. On your phone? Copy the download link from the demo and open it on your Mac to return to your scene.

## Does it record what I hear?

DuoEar processes audio on your Mac without saving or uploading recordings. It needs system audio recording permission for Mac playback. Adding an iPhone requires microphone permission to read USB audio.

Muting, cutting cables or closing the window can leave capture running. Pause your players and choose **停止采集** or **停止采集与分流** (Stop capture).

**Switching devices or stopping routing can send audio back to speakers.** Strict protection mutes built-in speakers and leaves them muted after quitting. It doesn’t cover external speakers, displays, phones or other apps playing directly. [Privacy and permissions](docs/PRIVACY.md)

[Illustrated setup](docs/USAGE.en.md) · [English guide](docs/QUICKSTART.md) · [Troubleshooting](SUPPORT.md) · [Feedback](https://github.com/XilaiWang/DuoEar/issues/new/choose) · [Private security reports](SECURITY.md)

Free for personal use and internal use by organizations. This repository provides downloads and documentation. Rights to DuoEar’s original source and redistribution are reserved. See the [binary license](LICENSE) and [third-party notices](Licenses/NOTICE.md).
