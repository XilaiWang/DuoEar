# DuoEar 0.23.3 Beta · Quick start

Use these installation steps only once the complete release assets are available. The browser exercise is silent and does not install the app.

Route two Mac apps to different ears or add USB audio from one or two iPhones. Connect your stereo Bluetooth headset to the Mac. This beta targets Apple silicon with macOS 26 or later. The interface is in Chinese. Device and OS coverage is limited.

## Install and update

In Releases, look for 0.23.3 Beta marked Pre-release. Under Assets, download DuoEar-0.23.3-macOS-arm64.zip and SHA256SUMS. If either file is missing, wait for the complete release. GitHub’s Source code downloads do not contain the installable app. In Terminal, type shasum -a 256 followed by a space, drag the ZIP into the window and press Return. Match all 64 characters to the entry for that exact filename. Stop if the checksum is missing, differs or macOS cannot verify the app.

Unzip the app in Finder. Move DuoEar to Applications before opening it. To upgrade, pause sensitive media, stop capture and quit with ⌘Q. Back up the old app and replace it in place. Keep the same app identity to retain preferences. Choose English under DuoEar → 安装与许可 for this guide. 隐私说明 contains an English summary. 使用许可 includes the English terms for free personal use and free internal use by organizations.

## If only one phone is audible

Check the two input meters, mute states and cable destinations. Check playback and the wired USB destination on the affected phone, then confirm the original headset on the Mac. Valid silence does not restart capture. If USB callbacks stall, the app closes the route. Only an unchanged, previously approved single-phone setup may retry once. Review both phones and manually restart a dual session.

## Get oriented

Pause private media. Lower your output volume. In 连接向导 → 输出, choose the headset you are wearing. 测试左右耳 plays one tone on the left and two on the right. In 音源, switch between 分流 (split) and 混音 (mix). The examples start with Mac and iPhone unless two phones are detected. Switching examples only changes the preview. Click 进入简洁模式 or 进入完整模式 to return to the main window, or 下一步 to check permissions. Use ? → 连接向导 to try the examples again.

The top button shows the current mode. A fresh install starts in 简洁 (simple). Use it for the whole Mac mix and optionally one iPhone. If you only want specific apps, switch to 完整 (full) and select your sources before you start. Full mode also supports two phones, Swap and Clear. When you have a selected app, extra app cards or a dual-phone session, the panel uses full mode. Switching modes never removes sources or expands capture.

In simple mode, 左 and 右 mean left and right for both headphones and speakers. Click the device name below them to change the output. The top presets 分流 and 混音 appear only when both Mac and iPhone have cables and are available. The active preset is highlighted. Other arrangements leave both unselected. Custom crossed cables or a mix on just one side show source names beside the channels.

For Mac audio alone, choose 回面板核对连线 if offered on first use, or 完成 to return to the panel. Drag a cable from the Mac card to either or both sides. Check the actual wiring and capture scope before clicking 开始. Choosing 混音 in the guide only changes the example.

In either mode, hover over or click a handle to reveal output controls or wiring tips. Click to pin it, click again to close. Use ⌥⌘O for output controls, ⌥⌘I for wiring tips, and Esc to close. The output slider changes system volume for all apps using that output when the device supports adjustment. A card slider adjusts only that source. An unplugged phone retains its saved volume even if the slider is hidden.

Drag from an inward edge of a source card to a channel. Swipe across a cable to cut. In simple mode the undo button appears when an edit can be undone. You can also press ⌘Z. Click ? → 声音诊断 for a diagnosis or ? → 权限管理 to review permissions.

Check 将采集 (planned capture) before starting and 采集中 (active capture) while routing. In simple mode click the notice beside the main button for details. If there is a risk of sound escaping through the speakers, pause the original media first. A connected single iPhone without a cable on the board stays outside a new session, even after permission was granted. To change input scope, stop capture, edit the cables, and start again. Cutting cables during playback does not stop capture. DuoEar processes selected Mac audio even with no Mac cable to keep its original playback from coming through. In dual-phone mode both USB streams are included. If the example differs from the real setup, return to the board to configure sources first.

## Mac and one iPhone

Use 简洁 for the whole Mac mix. If already routing Mac audio alone, stop routing first. Connect one unlocked iPhone using a USB data cable, then trust the Mac. If the phone card stays grey, choose Window → Show Audio Devices in Audio MIDI Setup and click Enable below the iPhone. Disable means the stream is already enabled. Leave the default input unchanged.

With a fresh setup and no custom wiring, Mac audio goes to both ears until one phone input is ready. If either card has no cable, drag one from an inside edge to a channel. Once both cards are wired, choose 分流 for Mac on the left and iPhone on the right, or 混音 for both sources on both sides. Check that 将采集 includes iPhone, then click 开始. Microphone permission lets DuoEar read the USB stream. System audio recording lets it process Mac playback. If prompted, restart after changing permissions. Play one source at a time to check the result.

## Split two Mac apps without a phone

In the guide, choose 两个应用 and click 进入完整模式. Leave phones disconnected or exit dual mode and cut all cables from the single phone before starting. Play ordinary audio in both apps. With routing stopped, select the first on the Mac card and the second under 添加应用. Choose 左右分流 or drag a cable from each card to an ear. Presets rearrange wired sources and newly added apps. To include a disconnected card again, drag a cable. Check that 将采集 does not include iPhone. Click 开始播放. System audio permission is required. A Mac-only session needs no microphone access.

Add or remove up to two extra apps during playback. The Mac and iPhone fold into a stack of cards. Sweep across them to browse, or pause over one to preview its routing and level. Click to edit. An app split from the running Mac mix inherits its routes, level and mute state. Removing it returns it to that mix. If the main card selects one app, a new card needs a cable and a removed app may play directly. Cards added while stopped also need a cable. Pause sensitive media before removal. Changing the primary source still requires stopping.

## Two iPhones

Connect two trusted iPhones by USB. Stop playback, check that the panel is in 完整 mode, choose 双手机, confirm the pair and select 接入并记住. This can change audio output on both phones. DuoEar can enable missing USB streams on this pair and restore levels, mute and cables per phone. If necessary, enable both in Audio MIDI Setup. Two independent stereo inputs are required. Start playback manually. Both are captured even if muted. Losing either input stops both. To revoke automatic connection, choose 设置 → 自动连接 → 取消自动接入.

## Automatic connection

Under 设置 → 自动连接, choose 手动 for manual restart or 原耳机续播 to resume an interrupted session when the original confirmed headset returns as the Mac stereo output. With a phone, the same USB connection must remain verifiable. Manual stop, cancellation, quitting or opening help while waiting cancels recovery. Resume paused media in its original player.

For automatic playback after unplugging and reconnecting one iPhone, enable 插线时自动启用手机音频 and select 绑定并续播 with your headset selected. Start manually once. This requires the same phone, input, headset, permissions and audio scope. Start manually for multiple apps, two phones or a phone already attached at launch. Adding a phone to a running Mac-only session never expands capture.

Adding or removing apps clears prior USB playback approval. Use 设置 → 隐私 → 撤销自动播放确认 to revoke the approval while keeping your bindings. A successful manual start can renew it. Leaving 绑定并续播 removes the automatic playback binding and approval after confirmation. The strict protection binding is separate.

## Internal speakers

When strict protection is off and the built-in stereo speakers are the default unmuted output, 系统直出 indicates direct Mac playback. The two cables show the system route even when no audio is playing. They are read-only. Your headset layout stays intact and capture stays off.

To change the system volume, expand the output bar with ⌥⌘O. If the speakers support volume adjustment, drag the slider without enabling routing. If the control is unavailable, check the output in Sound settings. Adjusting volume will never unmute the speakers.

To edit the cables or test the channels, pause private media, lower the volume and choose 启用扬声器分流. Unmute manually only when safe. Confirm each playback or test.

## When both ears are greyed out

Reconnect the original stereo Bluetooth headset and select it as the Mac output by expanding the output controls. A built-in speaker, mono call output or different headset with the same name cannot replace a bound headset. With Strict mode enabled the protected headset takes priority. All cables retract to their sources and editing stops while the ears are unavailable. Saved ear assignments, endpoints and levels stay intact. Phone cables return when both the headset and USB input are ready, in either order. Restoring cables does not grant playback permission.

## When the phone is greyed out

Connect one iPhone and enable its USB audio input. Neither end can attach to the phone until that input is available and matches the binding. On unplug, the phone cables retract. Only visible Mac cables respond to cuts, swaps and Clear. Phone shortcuts and any undo affecting a hidden cable are unavailable. Reconnecting restores the previous ear assignments and endpoint positions. To remove a saved phone cable, cut it after reconnecting. Reduce Motion skips these transitions. Automatic playback still depends on permissions, the output and saved playback settings.

## Stop and recover

Click the twin peaks in the menu bar to open quick controls. An outline indicates connection in progress. A filled background indicates active capture. Hover over the icon for the current status.

清空 disconnects cables while capture continues. Pause sensitive content before stopping. Use 停止采集 (停止采集与分流 in full mode) or Command Q. Click the capture summary to review selected apps and unwired sources. Closing the window can keep capture running in the menu bar. Only 在菜单栏运行 remembers that choice, separately for idle and capturing. 停止并关闭窗口 does not grant future background consent. Original apps may resume direct output. Desktop WeChat bypasses the mixer by default. Do not rely on this app to route phone calls.

Strict protection mutes the built-in speakers and checks the confirmed headset. It does not cover other speakers, displays, the phone or direct playback. After quitting, manually unmute in Sound settings only when safe. Disable the phone in Audio MIDI Setup or disconnect the cable to return sound to the phone.

## Privacy and removal

Audio is processed locally. App and device metadata are used for source selection, battery display and routing. Preferences include device bindings, identifiers or their digests, volume and routes. The support summary is previewed locally. Only copy it if you want to share it. Do not post recordings, logs, device names or private screenshots.

To erase app preferences, stop playback first, then use 设置 → 隐私 → 清除设置并退出 and confirm. This resets strict mode on the next launch. Remove the app separately. System permissions, backups and system mute settings are retained.

If DuoEar detects revoked or restricted microphone access, it stops sessions using USB inputs and forgets approval for automatic playback. Mac-only playback can continue. Your wiring, levels and device bindings stay intact. After granting access, start manually once to renew approval. A cached audio input alone cannot enable playback.

If stopping is unconfirmed, pause your original media until capture is released. Recheck your output and start manually after recovery. If saved settings cannot be verified, select the Mac source again and review both mute switches. A different USB audio input requires verification before reuse.

## Optional iPhone battery reading

Connect one trusted USB iPhone. A dash means that no reading was available. A plug indicates external power and a bolt indicates charging. On Apple silicon, users with Homebrew libimobiledevice can opt in under Settings → Privacy → iPhone battery. Reconfirm after updating the tools. DuoEar checks the USB identity and existing pairing before the battery query. This feature does not control charging or affect audio routing.

## Checking what you hear

Select one named main app and one extra app for the two-app exercise. Remove other routes from the capture plan before starting. An independent app that quits can be waiting to return while its card stays visible. Pause or mute does not revoke capture. During dual USB playback, Diagnostics shows the recent left and right peaks per phone after routing, before system volume. A dash means no reliable sample.

Stop first. Settings → Privacy → 恢复关窗询问 resets both close choices. For the all-Mac source with no extra apps, speaker routing or dual session, 本机设置 → 备份与恢复 → 导出本机备份 exports basic wiring, source levels and panel mode. Use a private local folder. Restore only your own .duoear file on the same Mac and user account with 从备份恢复. Check the preview, then reopen the app. Device bindings stay in place. A disconnected phone stays disconnected and automatic playback needs fresh confirmation.
