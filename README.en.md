[简体中文](README.md) · **English**

# DuoEar · Your Mac in one ear, your iPhone in the other

**Why switch your earbuds from Mac to iPhone and back for a ten-second clip?**

You’re watching a live lecture in the library. A classmate sends a video. Playing it out loud is out of the question. By the time you switch back to your Mac, the lecturer is on the next slide.

**Keep the lecture in your left ear and play the clip in your right.** Leave your Bluetooth earbuds connected to your Mac. Plug in your iPhone with a USB data cable and [set up the split](#add-an-iphone) before class. Both can play at once. Clip too loud? Turn down just the iPhone.

[Requirements and download](#check-your-setup) · [Explore listening setups](https://xilaiwang.github.io/DuoEar/en.html) · [Silent walkthrough in Chinese](https://xilaiwang.github.io/DuoEar/demo.html) · [English guide](docs/QUICKSTART.md)

**No iPhone? [Split two Mac apps](#start-with-two-mac-apps).** Requires Apple silicon and macOS 26.0 or later. Chinese interface. Free for personal use and internal use by organizations.

<p align="center">
  <img src="docs/images/simple.png" width="540" alt="Simple mode. The Mac goes to the left ear and the iPhone to the right, each with its own volume slider.">
</p>

## Two Mac apps competing for your attention?

### Play your own music until the show starts

The stream has played the same countdown music three times. Mute it and you’ll keep checking the window to see if the host is on.

Keep the stream low in your left ear and play your own music in the right. When the host comes on, pause the music and drag one more cable from the stream to your right ear. **Now the show is in stereo.**

**Try it.** [Connect two apps](#start-with-two-mac-apps) as shown below. Click **交换左右** (Swap) and listen for the song to move from right to left.

<p align="center">
  <img src="docs/images/mac-apps.png" width="540" alt="Full mode. Video on the left, music on the right, no phone connected.">
</p>

### Two matches kick off at once. Which one do you mute?

You mute one game. The next time you look, the score has changed. Keep the match you’re watching in stereo and turn the other down in your right ear. When that crowd roars, glance over.

Watching both on the web? Use two browsers you can select separately in DuoEar. Tabs in the same browser share a card. Safari requires the full Mac mix.

## Two people on a train. One pair of earbuds. Who gets them?

You want to finish a movie on your Mac. Your travel companion wants to hear a podcast on your iPhone. Use the setup in the first screenshot and take one earbud each. Set the two volumes separately in DuoEar and pause either player independently.

**Will you miss dialogue that’s only on the right?** When a source goes to just one ear, DuoEar combines its left and right channels. Even a line panned hard right reaches the left earbud. Pause other audio before sharing. Some apps can still play directly.

Screenshots use sample data. Before sharing, check [what gets captured and what can play through the speakers](#privacy-and-safe-listening).

## Check your setup

**Before downloading, open Apple menu → About This Mac.** You need **Apple silicon** (M series or A18 Pro) **and macOS 26.0 or later**. This arm64-only app cannot be installed on Intel Macs, macOS 15 or earlier, Windows, or phones.

| Setup | What to check |
| --- | --- |
| Mac | Examples include MacBook Air, MacBook Pro and Mac mini (M1 or newer), iMac (2021 or newer), Mac Studio (2022 or newer), Mac Pro (2023) and MacBook Neo (A18 Pro). Check both chip and installed OS. The model name alone is insufficient. |
| Headphones | Select stereo Bluetooth headphones as the Mac output. Mono call mode cannot split audio. Pair the headset to the Mac once. |
| Speakers | Built-in stereo speakers require manual confirmation with strict protection off. Sound will be audible to others. Wired headphones, USB audio interfaces, HDMI and AirPlay are not supported routing destinations. |
| Optional iPhone | Connect a USB data cable, unlock and trust the Mac. Enable the phone in Audio MIDI Setup and check for two input channels. A charge-only cable or Bluetooth alone will not work. No model-by-model iPhone or iOS guarantee. |
| Limits | iPhone playback only. No Android or iPad input, no headset microphone return to the phone and no guarantee of phone call audio over USB. |

See Apple’s [chip identification guide](https://support.apple.com/en-us/116943) and [macOS 26 model list](https://support.apple.com/en-us/122867). Intel Macs that run macOS 26 still cannot run this build.

This round used an M3 MacBook Air running macOS 26.6 and AirPods Pro. Other models have not been individually verified. No phone is required for Mac-only use.

> [!WARNING]
> **Dual-iPhone playback is experimental.** Both short tests with two phones failed. The left USB input briefly lost signal and ran out of buffered audio, which can cause audible dropouts. The two-hour endurance test was skipped. Start with two Mac apps or a Mac and one iPhone. Avoid this beta for uninterrupted monitoring.

**[Get 0.23.3 Beta](https://github.com/XilaiWang/DuoEar/releases/tag/v0.23.3-beta.1)** · [Setup and updates](docs/QUICKSTART.md) · [Report a problem](https://github.com/XilaiWang/DuoEar/issues/new/choose)

## Install on macOS

1. Open the [0.23.3 Beta release](https://github.com/XilaiWang/DuoEar/releases/tag/v0.23.3-beta.1). Under **Assets**, download `DuoEar-0.23.3-macOS-arm64.zip` and `SHA256SUMS`. GitHub’s **Source code** archives contain the public documentation only.
2. In Terminal, type `shasum -a 256` followed by a space, drag the downloaded ZIP into the window and press Return. Compare all 64 characters with the matching entry in `SHA256SUMS` and the value below. If they differ or macOS cannot verify the app, stop and keep macOS security checks enabled.

   ```text
   0143d8a57c0a8f32396f90f6ed790cc374de029f5428063d8d160955160841b1
   ```

3. Unzip in Finder, move **DuoEar** to **Applications**, then open it. Check **DuoEar → 关于 DuoEar** for build 46. If upgrading, pause media, stop capture, quit with **⌘Q** and back up the old app and settings before replacing it in place.

## Start with two Mac apps

Pause private audio, turn the volume down and select your stereo Bluetooth headphones as the Mac output. In the setup guide, **连接向导 → 输出 → 测试左右耳** plays one tone on the left and two on the right.

1. Leave the phone unplugged. With routing stopped, click **简洁** (Simple) to switch to **完整** (Full). Play something recognizable in each app so both appear in the source menu.
2. Select the first app on the Mac card. Click **添加应用** (Add app) for the second. Choose **左右分流** (Split) or drag from the inner edge of each card to the ear you want.
3. Click **将采集** (Planned capture). Check that only the two apps appear. If you see **另含微信**, WeChat is included too. Pause WeChat and choose **设置 → 微信 → 直连双耳** to let it play directly.
4. Click **开始播放** (Start) and grant system audio recording permission when prompted. Mac-only routing needs no microphone permission. Pause the first app to check that only the right ear plays, then reverse the test.

**Change the mix.** Drag across a cable to cut it, press **⌘Z** to undo or click **交换左右** to swap sides. Hover over the stacked cards to preview each source and click one to edit it. The card slider affects one source. **⌥⌘O** opens the system output controls.

**App limits.** Full mode supports a main source and up to two extra app cards. Tabs in the same browser share a card. Safari requires the whole Mac mix, which includes more audio than a single app. Unselected apps may still play directly.

## Add an iPhone

![Mac audio on the left and a USB-connected iPhone on the right](docs/images/mac-phone.png)

1. Stop capture. For the whole Mac mix plus one iPhone, use **简洁** (Simple). Stay in Full mode if you want a specific Mac app.
2. Connect an unlocked iPhone with a USB data cable and trust the Mac. If the phone card stays grey, open **Audio MIDI Setup → Window → Show Audio Devices**. Click **Enable** under the iPhone. If you see **Disable**, the input is already enabled. Leave the Mac’s default input unchanged.
3. Make sure the phone is playing to the wired USB output and your headphones are still the Mac output. Wire both source cards. In Simple mode choose **分流** (Split) or **混音** (Mix). Check **将采集** for the iPhone, then click **开始** (Start). macOS requires microphone permission to read USB playback.

DuoEar supports iPhone media playback. Phone calls and sending the headset microphone back to the iPhone are outside its scope.

<details>
<summary>Two iPhones over USB · Experimental, known dropouts</summary>

![Two USB phone inputs wired to separate ears in Full mode](docs/images/dual.png)

macOS must expose two independent stereo USB inputs. Stop capture, connect both trusted phones, then choose **完整 → 双手机**. Confirm the pair before choosing **接入并记住** (Connect and remember). This can change playback destinations on both phones. Check both wired outputs and start manually.

Both USB streams are captured even if one is muted or has no cable on the board. Disconnecting either phone stops both streams. Check the destinations and restart manually after reconnecting. If one side cuts out, pause both phones and stop capture. Check **? → 声音诊断** (Audio diagnostics) or return to a single phone.

</details>

## Privacy and safe listening

- Audio is processed locally. DuoEar does not save recordings. Check **将采集** before starting and **采集中** while running. Selected Mac audio can still be processed without a visible cable.
- **Cutting a cable, muting or closing the window can leave capture running.** Pause the original players first because they may resume direct output. Click **停止采集** or **停止采集与分流** to stop. Use the menu bar icon to reopen the panel or press **⌘Q** to quit.
- **设置 → 播放保护 → 严格防外放** binds playback to your chosen headset and mutes the Mac’s built-in speakers. They stay muted after quitting. This protection does not cover external speakers, monitors, phones or other apps playing directly.

[Privacy and permissions](docs/PRIVACY.md) · [Troubleshooting](SUPPORT.md) · [Feedback](https://github.com/XilaiWang/DuoEar/issues/new/choose)

For unexpected speaker playback, unintended capture or trouble stopping, pause the original players, stop capture and quit. Use a [private security report](https://github.com/XilaiWang/DuoEar/security/advisories/new). Keep recordings, device names, account details and raw logs out of public issues.

## License

Free for personal use and internal use by organizations. DuoEar’s original source and redistribution rights are reserved. Please share the release link. See the [binary license](LICENSE) and [third-party notices](Licenses/NOTICE.md).
