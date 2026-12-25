[简体中文](README.md) · **English**

<h1 align="center"><img src="docs/images/duoear.png" width="42" align="absmiddle" alt=""> DuoEar</h1>

<p align="center">
  <strong>One pair. A sound for each ear.</strong><br>
  You’re in a library. A friend sends a ten-second clip. By the time you switch your headphones to your phone and back, the teacher has moved on.<br>
  Keep the class on your left and the clip on your right. Pair your headphones with your Mac and plug in your iPhone via USB.<br>
  <strong>Two Mac apps work on their own. No phone needed.</strong>
</p>

<p align="center">
  <a href="https://xilaiwang.github.io/DuoEar/en.html#daily"><img src="docs/images/listen-en.svg" width="126" alt="Try the 12s demo"></a>
  <a href="https://xilaiwang.github.io/DuoEar/en.html#download"><img src="docs/images/download-en.svg" width="140" alt="Mac requirements and download"></a><br>
  Turn your headphones down. Open the <a href="https://xilaiwang.github.io/DuoEar/en.html#daily">voice demo</a> and select <strong>Play 12s demo</strong>. No install needed.<br>
  Free · Apple silicon · macOS 26.0+ · Stereo Bluetooth · Chinese interface · <a href="https://xilaiwang.github.io/DuoEar/en.html#download">Check your Mac</a>
</p>

<p align="center">
  <a href="https://xilaiwang.github.io/DuoEar/en.html#daily"><img src="docs/images/compare-en.png" width="720" alt="Both voices start in both ears. DuoEar puts the teacher on the left and your friend on the right. Select the image to try it."></a>
</p>

## Four seconds in, can you still hear your friend on the left?

Listen for the moment the voices separate. At the end, select **Same clip**. The same three seconds play twice, first mixed and then split, with the volume settings unchanged.

The demo plays synthetic samples without capturing device audio. **Default mix** simulates hearing both sources in both ears. In practice, your headphones stay connected to your Mac. Already charging your iPhone from it? Use a USB data cable. Unlock the phone, trust your Mac, enable the phone in Audio MIDI Setup and leave it plugged in.

## Two games. Which one do you mute?

Your soccer team breaks away. There are eight seconds on the shot clock in the basketball game. Even with basketball turned down, you still hear both commentators in your left ear. Move basketball to the right. Now you can follow the attack on the left and glance over when you hear a three go in.

| Choose a scene | Try this setup |
| --- | --- |
| [Two games at once](https://xilaiwang.github.io/DuoEar/en.html#auto) | Use two separate Mac apps. Keep soccer in stereo and turn basketball down in the right ear only. |
| [One pair of earbuds on a train](https://xilaiwang.github.io/DuoEar/en.html#sharing) | Take one earbud each. Hear a movie on the left and a podcast on the right. Pause other players first. Some apps can play directly. |
| [Follow a stream without losing track of footsteps](https://xilaiwang.github.io/DuoEar/en.html#gaming) | Keep the game in stereo and the stream quiet on the left. USB and Bluetooth can add latency. |
| [A voice message arrives during a movie](https://xilaiwang.github.io/DuoEar/en.html#message) | Movie on the left, message on the right. USB playback depends on the phone app. This example covers recorded messages only. Calls have separate restrictions. |
| [Listen to rain without missing a reply](https://xilaiwang.github.io/DuoEar/en.html#focus) | Rain in both ears and a chat app’s alerts on the right. System notifications may bypass the app. |

[Compare the commentators manually](https://xilaiwang.github.io/DuoEar/en.html#commentary). During split playback, hold **Default mix** to hear both voices together again and release to return. If they sound the same, [check your left and right channels](https://xilaiwang.github.io/DuoEar/en.html#check).

<details>
<summary>Sound effects</summary>

[Chimes and waves](https://xilaiwang.github.io/DuoEar/en.html#listen) · [Manual comparison](https://xilaiwang.github.io/DuoEar/en.html#compare) · [Chalk and birdsong](https://xilaiwang.github.io/DuoEar/en.html#class) · [Whistles and dribbles](https://xilaiwang.github.io/DuoEar/en.html#matches)

</details>

## Set it up on your Mac

Pause private audio, lower the volume and select your stereo Bluetooth headphones as the Mac output.

- **Class and clip · Mac and iPhone.** Enable your iPhone in Audio MIDI Setup. Keep the USB data cable connected. No phone app needed. In **简洁** (Simple) mode, connect Mac to the left and iPhone to the right.
- **Two games · Two Mac apps.** Play each game in a separate Mac app. In **完整** (Full) mode, choose soccer and click **添加应用** (Add app) for basketball. Connect soccer to both ears and basketball to the right only. Turn basketball down.

Drag from the inner edge of a source card to an ear. Check **将采集** (Planned capture) before starting. Both ears preserve stereo. One ear gets both channels combined. [Follow the illustrated steps](docs/USAGE.en.md)

<p align="center">
  <a href="https://xilaiwang.github.io/DuoEar/en.html#daily"><img src="docs/images/routing.gif" width="520" alt="DuoEar cable controls with simulated devices and pointer movements. Tap to hear the class and clip."></a><br>
  App preview with simulated devices and pointer movements.
</p>

## Before you download

| Check | Mac app requirements |
| --- | --- |
| Computer | Open **About This Mac**. You need **Apple silicon (M1 onward or A18 Pro) and macOS 26.0 or later**. Intel Macs are unsupported. |
| Headphones | Use stereo Bluetooth headphones. AirPods are optional. Wired headphones work for the web demo only. Some Macs can also route sound to their built-in stereo speakers. |
| Sources | Two separate Mac apps work without a phone. Tabs in one browser share a source. An iPhone requires a USB data cable. |

We tested an M3 MacBook Air with AirPods Pro. Other devices haven’t been individually verified. [Check Mac models, headphones and USB input](docs/USAGE.en.md)

> **Using two iPhones at once is experimental and can cause audio dropouts.** Both short tests failed. The two-hour run was skipped. Start with two Mac apps or a Mac and one iPhone.

**[Download DuoEar 0.23.3 Beta for free · ZIP](https://github.com/XilaiWang/DuoEar/releases/download/v0.23.3-beta.1/DuoEar-0.23.3-macOS-arm64.zip)** · [Checksums](https://github.com/XilaiWang/DuoEar/releases/download/v0.23.3-beta.1/SHA256SUMS) · [Install or update](docs/QUICKSTART.md)

[Build 46](https://github.com/XilaiWang/DuoEar/releases/tag/v0.23.3-beta.1), about 1.6 MB. Signed with Developer ID and notarized by Apple. Chinese interface with an English guide. Verify the ZIP, unzip it in Finder and drag DuoEar to Applications. On your phone? Copy the download link from the demo and open it on your Mac to return to your scene.

## Does it record what I hear?

DuoEar processes audio on your Mac without saving or uploading recordings. It needs system audio recording permission for Mac playback. Adding an iPhone requires microphone permission to read USB audio.

Muting, disconnecting sources on screen or closing the window can leave capture running. Pause your players and choose **停止采集** or **停止采集与分流** (Stop capture).

**Switching devices or stopping routing can send audio back to speakers.** Strict protection mutes built-in speakers and leaves them muted after quitting. It doesn’t cover external speakers, displays, phones or other apps playing directly. [Privacy and permissions](docs/PRIVACY.md)

[Illustrated setup](docs/USAGE.en.md) · [English guide](docs/QUICKSTART.md) · [Troubleshooting](SUPPORT.md) · [Feedback](https://github.com/XilaiWang/DuoEar/issues/new/choose) · [Private security reports](SECURITY.md)

Free for personal use and internal use by organizations. This repository provides downloads and documentation. Rights to DuoEar’s original source and redistribution are reserved. See the [binary license](LICENSE) and [third-party notices](Licenses/NOTICE.md).
