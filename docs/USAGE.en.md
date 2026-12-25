[简体中文](USAGE.md) · [Back to DuoEar](../README.en.md)

# DuoEar 0.23.3 Beta · Illustrated setup

## Hear the difference in 12 seconds

Put on stereo headphones and turn down the volume. Open [the photography class and phone clip](https://xilaiwang.github.io/DuoEar/en.html#daily) and select **Play 12s demo**. The page plays samples, so you don’t need to install the app or connect a phone. Focus on your left ear first.

| Time | What to listen for |
| --- | --- |
| 0–4 seconds | Listen for your teacher and your friend in the left ear. The right ear hears both, too. |
| 4–8 seconds | Can you still hear your friend on the left? Now the teacher is on the left and your friend is on the right. |
| 8–12 seconds | Hold **Default mix** to compare. Release to return to the split. The timer keeps running and playback stops at 12 seconds. |

**Hear the same words twice.** When the demo ends, select **Same clip**. The same three seconds play first mixed, then split, with the volume settings unchanged. Try it with the class, the two games or the movie and voice message.

**Ready to use your own audio?** Select **Check & download**. On a phone, select **Copy link for Mac** and send yourself the link. Open it on your Mac to see the same scene and its setup instructions.

**Prefer to switch manually?** Adjusting either volume keeps the demo running as long as both stay above zero. Muting or rewiring gives you control. To start in manual mode, open [the two commentators](https://xilaiwang.github.io/DuoEar/en.html#commentary), select **Manual**, then select **DuoEar**. Which voice disappeared from your left ear? Tap **Default mix** to switch back. When the demo itself has keyboard focus, you can hold the space bar to compare.

## Choose a scene

The first three scenes use original synthetic voices. The others use sound effects. Splitting audio helps tell the sources apart. Following two conversations at once may still take effort.

| Try a scene | Left | Right |
| --- | --- | --- |
| [Class and clip](https://xilaiwang.github.io/DuoEar/en.html#daily) | Teacher | A friend's beach video |
| [Two games](https://xilaiwang.github.io/DuoEar/en.html#auto) | Soccer | Both games |
| [Movie and voice message](https://xilaiwang.github.io/DuoEar/en.html#message) | Film narrator | Voice message |
| [Chimes and waves](https://xilaiwang.github.io/DuoEar/en.html#listen) | Wind chimes | Waves |
| [Class sounds](https://xilaiwang.github.io/DuoEar/en.html#class) | Chalk on a board | Birdsong |
| [Game and stream](https://xilaiwang.github.io/DuoEar/en.html#gaming) | Cheers and steps | Steps |
| [Sports sounds](https://xilaiwang.github.io/DuoEar/en.html#matches) | Soccer whistle | Whistle and dribbles |
| [Share a pair](https://xilaiwang.github.io/DuoEar/en.html#sharing) | Train | Crackling fire |
| [Focus](https://xilaiwang.github.io/DuoEar/en.html#focus) | Rain | Rain and a message alert |

**Can’t hear a difference?** Make sure both sources are unmuted and above zero. Sending everything to both ears sounds the same as the default mix. If you’ve changed the connections, select **Restore preset**. Try [comparing two sound effects](https://xilaiwang.github.io/DuoEar/en.html#compare) or [check your left and right channels](https://xilaiwang.github.io/DuoEar/en.html#check).

**Try your own mix.** In DuoEar mode, tap a source card and an ear to connect them. Tap the same pair again to disconnect. On a phone, swipe vertically to scroll or across a cable horizontally to cut it. On a computer, drag a cable or use Tab and Enter to select cards. Press Esc to stop. Playback also stops when the tab is hidden or after 60 seconds of manual listening.

**Share a scene.** Use the share icon to send a friend a link. It won’t autoplay or carry over your volume or mute settings.

The demo uses sample sounds and never captures device audio. It can’t test latency or hardware compatibility. You can also try the [silent walkthrough in Chinese](https://xilaiwang.github.io/DuoEar/demo.html). Web presets can reconnect samples. The Mac app leaves disconnected sources out of presets, so check **将采集** (Planned capture) before starting.

## Use your own audio

Pair your stereo Bluetooth headphones with your Mac. Two Mac apps work without a phone. To add an iPhone, leave it connected to the Mac with a USB data cable. No phone app or Bluetooth multipoint required. The app interface is in Chinese. The steps below use the same labels as the app.

- **Photography class and clip.** Connect your Mac to the left ear and your iPhone to the right. Start routing, then play the clip. When it ends, your connections stay in place. To hear the class in both ears again, drag from the Mac card to the right ear, too.
- **Two games.** Choose two separate Mac apps. Send soccer to both ears and basketball to the right only, then turn basketball down. Two tabs in the same browser share a source.
- **Share one pair of earbuds.** Pause private audio first. Send the movie to the left ear and the podcast to the right. Take one earbud each. Check for other apps playing directly before setting each volume.
- **Movie and voice message.** Connect your iPhone first and choose the wired USB output. Send Mac audio to the left and iPhone playback to the right. Try a nonprivate message first to check whether your app sends it over USB. Voice and video calls may use a different output.

## Check your setup

**Before downloading, open Apple menu → About This Mac.** You need **Apple silicon** (M series or A18 Pro) **and macOS 26.0 or later**. This arm64-only app cannot be installed on Intel Macs, macOS 15 or earlier, Windows, or phones.

| Setup | What to check |
| --- | --- |
| Mac | Examples include MacBook Air, MacBook Pro and Mac mini (M1 or newer), iMac (2021 or newer), Mac Studio (2022 or newer), Mac Pro (2023) and MacBook Neo (A18 Pro). Check both chip and installed OS. The model name alone is insufficient. |
| Headphones | Select stereo Bluetooth headphones as the Mac output. AirPods are optional. Mono call mode cannot split audio. Pair the headset to the Mac once. |
| Speakers | Built-in stereo speakers require manual confirmation with strict protection off. Sound will be audible to others. |
| Other outputs | You can try the web demo through wired headphones. The Mac app cannot route to wired headphones, USB audio interfaces, HDMI or AirPlay. |
| Optional iPhone | Connect a USB data cable, unlock and trust the Mac. Enable the phone in Audio MIDI Setup and check for two input channels. A charge-only cable or Bluetooth alone will not work. No model-by-model iPhone or iOS guarantee. |
| Limits | iPhone playback only. No Android or iPad input, no headset microphone return to the phone and no guarantee of phone call audio over USB. |

See Apple’s [chip identification guide](https://support.apple.com/en-us/116943) and [macOS 26 model list](https://support.apple.com/en-us/122867). Intel Macs that run macOS 26 still cannot run this build.

This round used an M3 MacBook Air running macOS 26.6 and AirPods Pro. Other models have not been individually verified. No phone is required for Mac-only use.

> [!WARNING]
> **Dual-iPhone playback is experimental.** Both short tests with two phones failed. The left USB input briefly lost signal and ran out of buffered audio, which can cause audible dropouts. The two-hour endurance test was skipped. Start with two Mac apps or a Mac and one iPhone. Avoid this beta for uninterrupted monitoring.

**[Get 0.23.3 Beta](https://github.com/XilaiWang/DuoEar/releases/tag/v0.23.3-beta.1)** · [Setup and updates](QUICKSTART.md) · [Report a problem](https://github.com/XilaiWang/DuoEar/issues/new/choose)

## Install on macOS

1. Open the [0.23.3 Beta release](https://github.com/XilaiWang/DuoEar/releases/tag/v0.23.3-beta.1). Under **Assets**, download `DuoEar-0.23.3-macOS-arm64.zip` and `SHA256SUMS`. GitHub’s **Source code** archives contain the public documentation only.
2. In Terminal, type `shasum -a 256` followed by a space, drag the downloaded ZIP into the window and press Return. Compare all 64 characters with the matching entry in `SHA256SUMS` and the value below. If they differ or macOS cannot verify the app, stop and keep macOS security checks enabled.

   ```text
   0143d8a57c0a8f32396f90f6ed790cc374de029f5428063d8d160955160841b1
   ```

3. Unzip in Finder, move **DuoEar** to **Applications**, then open it. Check **DuoEar → 关于 DuoEar** for build 46. If upgrading, pause media, stop capture, quit with **⌘Q** and back up the old app and settings before replacing it in place.

## Start with two Mac apps

![Full mode. Video on the left and music on the right. No phone connected.](images/mac-apps.png)

Pause private audio, turn the volume down and select your stereo Bluetooth headphones as the Mac output. In the setup guide, **连接向导 → 输出 → 测试左右耳** plays one tone on the left and two on the right.

1. Leave the phone unplugged. With routing stopped, click **简洁** (Simple) to switch to **完整** (Full). Play something recognizable in each app so both appear in the source menu.
2. Select the first app on the Mac card. Click **添加应用** (Add app) for the second. Choose **左右分流** (Split) or drag from the inner edge of each card to the ear you want.
3. Click **将采集** (Planned capture). Check that only the two apps appear. If you see **另含微信**, WeChat is included too. Pause WeChat and choose **设置 → 微信 → 直连双耳** to let it play directly.
4. Click **开始播放** (Start) and grant system audio recording permission when prompted. Mac-only routing needs no microphone permission. Pause the first app to check that only the right ear plays, then reverse the test.

**Follow two games.** Use soccer and basketball apps in the steps above. Start with soccer on the left and basketball on the right. Drag from the soccer card to the right ear as well. Turn down basketball and leave it on the right only. Pause basketball. Both ears should still get soccer. Resume basketball and pause soccer. Only the right ear should play. For any source sent to a single ear, DuoEar combines its two channels.

The Focus example needs a separately selectable app that plays its own alerts. System notifications may play through a different route. Desktop WeChat bypasses DuoEar in direct mode.

**Change the mix.** Drag across a cable to cut it, press **⌘Z** to undo or click **交换左右** to swap sides. Hover over the stacked cards to preview each source and click one to edit it. The card slider affects one source. **⌥⌘O** opens the system output controls.

**App limits.** Full mode supports a main source and up to two extra app cards. Tabs in the same browser share a card. Safari requires the whole Mac mix, which includes more audio than a single app. Unselected apps may still play directly.

## Add an iPhone

![Simple mode. Drag one cable from each source card to the chosen ear.](images/simple.png)

![Mac audio on the left and a USB-connected iPhone on the right](images/mac-phone.png)

1. Stop capture. For the whole Mac mix plus one iPhone, use **简洁** (Simple). Stay in Full mode if you want a specific Mac app.
2. Connect an unlocked iPhone with a USB data cable and trust the Mac. If the phone card stays grey, open **Audio MIDI Setup → Window → Show Audio Devices**. Click **Enable** under the iPhone. If you see **Disable**, the input is already enabled. Leave the Mac’s default input unchanged.
3. Make sure the phone is playing to the wired USB output and your headphones are still the Mac output. Wire both source cards. In Simple mode choose **分流** (Split) or **混音** (Mix). Check **将采集** for the iPhone, then click **开始** (Start). macOS requires microphone permission to read USB playback.

DuoEar supports iPhone media playback. Phone calls and sending the headset microphone back to the iPhone are outside its scope.

<details>
<summary>Two iPhones over USB · Experimental, known dropouts</summary>

![Two USB phone inputs wired to separate ears in Full mode](images/dual.png)

macOS must expose two independent stereo USB inputs. Stop capture, connect both trusted phones, then choose **完整 → 双手机**. Confirm the pair before choosing **接入并记住** (Connect and remember). This can change playback destinations on both phones. Check both wired outputs and start manually.

Both USB streams are captured even if one is muted or disconnected on screen. Disconnecting either phone stops both streams. Check the destinations and restart manually after reconnecting. If one side cuts out, pause both phones and stop capture. Check **? → 声音诊断** (Audio diagnostics) or return to a single phone.

</details>

## Built-in speakers

![Direct output through the Mac’s built-in speakers.](images/direct.png)

**系统直出** (Direct output) shows the Mac’s current output even if nothing is playing. DuoEar isn’t capturing audio in this mode. The cables are for display only. Point at the output bar or press **⌥⌘O** to adjust system volume for all apps that follow that output.

![Expanded output controls with the Mac volume slider.](images/expanded.png)

Routing to built-in stereo speakers takes separate confirmation with strict protection disabled. People nearby will hear the result. Keep private playback paused.

## Privacy and safe listening

The [English quick start](QUICKSTART.md) also covers connection settings, microphone access, recovery and removal.

- Audio is processed locally. DuoEar does not save or upload recordings. Check **将采集** before starting and **采集中** while running. Selected Mac audio can still be processed without a visible cable.
- **Cutting a cable, muting or closing the window can leave capture running.** Pause the original players first because they may resume direct output. Click **停止采集** or **停止采集与分流** to stop. Use the menu bar icon to reopen the panel or press **⌘Q** to quit.
- **设置 → 播放保护 → 严格防外放** binds playback to your chosen headset and mutes the Mac’s built-in speakers. They stay muted after quitting. This protection does not cover external speakers, monitors, phones or other apps playing directly.

[Privacy and permissions](PRIVACY.md) · [Troubleshooting](../SUPPORT.md) · [Feedback](https://github.com/XilaiWang/DuoEar/issues/new/choose)

For unexpected speaker playback, unintended capture or trouble stopping, pause the original players, stop capture and quit. Use a [private security report](https://github.com/XilaiWang/DuoEar/security/advisories/new). Keep recordings, device names, account details and raw logs out of public issues.
