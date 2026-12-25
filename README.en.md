[简体中文](README.md) · **English**

<h1 align="center"><img src="docs/images/duoear.png" width="52" align="absmiddle" alt=""> DuoEar</h1>

<p align="center">
  <strong>One pair of headphones. Mac on the left, iPhone on the right.</strong><br>
  Two Mac apps? Keep one in stereo and the other low in your right ear.
</p>

<p align="center">
  <a href="https://xilaiwang.github.io/DuoEar/en.html#listen"><img src="docs/images/listen-en.svg" width="124" alt="Try the audio demo"></a>
  <a href="https://xilaiwang.github.io/DuoEar/en.html#download"><img src="docs/images/download-en.svg" width="168" alt="Check Mac compatibility and download"></a>
</p>

<p align="center">
  Turn the volume down. Tap the animation to hear chimes and waves.<br>
  <a href="https://xilaiwang.github.io/DuoEar/en.html#listen"><img src="docs/images/routing.gif" width="520" alt="DuoEar interface with simulated devices and pointer movements. Tap to try the audio demo."></a>
</p>

## My Mac plays both apps. Why use DuoEar?

If you’re happy hearing music and video mixed together, **your Mac already does the job**. You can also use one earbud for your phone and play your Mac through its speakers, though anyone nearby will hear them too.

Following two matches? Turning one down still leaves its commentary in both ears. DuoEar lets you **send each match to the left, right or both ears and set its volume separately**. Choose both ears to keep stereo. For one ear, DuoEar combines the two channels.

**Pair your Bluetooth headphones with your Mac.** The Mac handles both ears. Two Mac apps work without a phone. To add an iPhone, connect it to the Mac with a **USB data cable**, enable USB audio and leave it plugged in. No iPhone app or Bluetooth multipoint required.

## Five ways to try it

[Compare Standard playback with DuoEar](https://xilaiwang.github.io/DuoEar/en.html#listen). The demo generates sample sounds in your browser. It needs no installation and never captures your audio.

- **Lecture and video** · In the library, keep the lecture on your Mac in your left ear. Play a clip from your iPhone in your right.
- **Game and livestream** · Keep your iPhone game in stereo so you can tell where footsteps are coming from. Send quiet commentary from your Mac to your left ear. USB and Bluetooth can add latency.
- **Two matches** · Keep the main match in stereo and the other low in your right ear. Glance over when the action picks up. Choose two separate Mac apps. Tabs in one browser share a source.
- **Share a pair** · On a train, take one earbud for your movie and give the other to a friend for their podcast. Pause other players first. Some apps can play directly.
- **Focus time** · Hear rain in both ears and a quiet message alert on the right. Choose a chat app that plays its own alerts and appears as a separate source. System notifications may bypass it.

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
