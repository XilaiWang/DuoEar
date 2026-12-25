# DuoEar 0.23.3 Beta · 数据与权限

手机名称来自 macOS 音频设备面板与本机可用的 USB 设备描述。应用在内存中按本次接入标识、USB 端口和系统音频标识核对名称及机型，不按列表顺序猜测。未打开照片会话，不读取手机文件，不把识别用的原始序列号或双机显示名加入偏好或报告。原有单机绑定单独保存。

点「双手机」时，应用在本机读取 USB 标识并计算组合摘要。确认后可启用这两台设备缺少的 USB 音频。自动接入只授权最近确认的一组，保存对应组合与音频标识的摘要。取消自动接入会撤销授权，仍会在本机保留以前各组手动接线的恢复记录，直至清除全部设置。每台手机的双机音量、静音、连线与位置以设备标识摘要关联，不保存原始序列号。可在「设置 → 自动连接」取消双机自动接入，在「设置 → 隐私」清除全部设置。双机不覆盖单机绑定，不自动播放。手动开始后会采集两台的 USB 音频，静音与剪线只影响播放，停止分流才会结束采集。

内建扬声器分流由用户手动启用，试音和播放均需当次确认。不会自动解除系统静音，不会把扬声器记作可信耳机。关闭严格保护后，其他应用可能直接外放。

Beta 使用说明 · English summary below

DuoEar 在 Mac 内存中实时处理各路播放声。无需账号。DuoEar 不保存录音，不上传音频、偏好、诊断内容或使用统计。

## 音频中断时

Mac 主音源和独立应用分别在内存中统计音频处理进度。持续停滞时再核对对应进程是否在播放。确认异常后停止本次分流，需要手动恢复。不凭低电平或静音自动重启。

播放期间，DuoEar 在内存中检查每路 USB 输入、输出和缓冲的更新进度。电平为零时仍可正常接收静音数据。设备名称只用于本机显示，复制的诊断摘要不包含名称、设备标识或错误原文。

持续中断时会先关闭分流输出，再释放本次采集。已确认单机自动播放且仍是相同的手机、耳机和音源时，DuoEar 最多自动重试一次。双机、身份无法确认或授权失效时需要手动开始。停止采集、撤销确认或拔线可取消等待中的重试。

## 想停止采集时

先暂停私密内容，再点「停止采集」（完整模式及菜单栏为「停止采集与分流」），或按 ⌘Q 退出。空闲和采集时分别确认关窗行为。只有选择「在菜单栏运行」才记住对应选择。选择「停止并关闭窗口」不会默认允许下次后台采集。连线、静音和音量只决定你听到什么。即使清空连线，已选音源的采集也可能继续。

停止后，其他应用可能恢复直接播放。更改下方的输出设备菜单会影响跟随系统输出的应用。严格模式限制 DuoEar 使用已绑定的耳机，并检查和静音内建扬声器。外接音箱、显示器、手机及其他应用自己的输出路径不在这项保护内。退出不会解除内建静音。

## 如何选择采集范围

正在播放全部「Mac 音频」且独立音源还有空位时，前台主窗口出现可添加的音源、回到全局播放或打开「添加应用」列表时，会在现有采集范围内，为最多两个正在出声的候选应用静音预热临时通道。准备第二个音源时，第一个应用仍在原来的通道，通话排除与独立应用的静音、音量和接线继续生效。预热会处理已在分流中的声音，选中前不会从新通道播放、改变连线或保存音频。未打开列表时，预热最多保留 8 秒，应用退到后台时提前释放。关闭列表后释放未用通道。单应用采集和已排除的通话不参与预热。

仅在本机显式使用 `--measure-handoff` 启动时，程序会把增删类型和交接前后的数字时标写到标准输出，用于测量渲染耗时。默认关闭，不含应用名称、设备标识或声音。

显式使用本机测试参数 `--measure-usb` 且正在双机播放时，程序向标准输出写入单调时标、两路是否检测到信号、输入采样率和缓冲欠载、溢出次数。默认关闭，不写声音、峰值、设备名称或标识。

只使用 Mac 时无需连接手机或申请麦克风权限。单手机模式开始时，只有手机有连线才会申请或使用手机音频权限。手机已授权、已插线或已自动启用都不代表会读取音频。只接手机时，为抑制 Mac 原声直出，仍处理已选 Mac 音源。双手机模式会同时读取两台。纯 Mac 播放期间插入手机不会扩大采集范围。想更换采集范围，请停止、调整连线、核对范围再开始。

接线预设不会重新连接已剪断的音源。点底部的采集范围可查看具体应用及未接线、静音状态。应用名称仅在本机显示，匿名诊断摘要不含名称。每张独立应用卡使用应用标识及其音频进程匹配音源。DuoEar 在本机保存卡片名称、应用标识、音量、静音、连线及端点。独立应用会从其余 Mac 声音中排除。增删卡片后，原有插线自动播放确认失效。悬停只显示本地音源状态。移除主卡单选范围外的独立应用时，该应用可能恢复直接播放。诊断摘要仅显示数量、状态等信息，省略具体应用名称。清除设置会一并删除卡片记录。

## 各项权限的用途

macOS 把 iPhone 的 USB 播放声视为音频输入，因此需要「麦克风」权限。DuoEar 读取手机的 USB 立体声输入，不采集 Mac 内建麦克风的环境声。手机通道按已确认的 USB 设备单独打开，不修改或回退到系统默认输入。在「? → 权限管理」中单独授权不会开始播放。

DuoEar 通过「系统音频录制」权限处理你选择的 Mac 播放声，不录制屏幕。选择「Mac 音频」时，多款应用的声音都可能进入分流。电脑微信默认直连，可绕过连线。若开启微信跟随，即使单选其他应用，微信声音也可能同时进入分流。

要撤销权限，先停止采集，在「系统设置 → 隐私与安全性」中检查「麦克风」和「屏幕与系统音频录制」。按系统提示重新打开应用。检测到麦克风权限被撤销或受限后，DuoEar 会停止涉及 USB 输入的采集和自动恢复，并清除插线自动播放确认。纯 Mac 会话可继续。重新授权后请手动开始一次。连线、音量和设备绑定保留。

## 启动和待机时检查什么

启动时，DuoEar 检查安装位置，在需要时提示你用访达安装。为避免同一用户下相同应用标识的副本同时处理音频，应用在用户临时目录使用空锁文件。退出后锁会释放，空文件可能保留。重复打开时，可通过本机通知唤起已有窗口，通知只携带应用标识。

为了识别音源、设备和通话状态，应用在本机读取音频设备、USB 连接、正在运行的应用、音频进程的标识与路径，以及输入输出活动。通话降音根据电脑微信的音频活动判断是否在通话，可能误判。DuoEar 不读取聊天消息。

显示电量时，应用会读取 Mac 电源状态。使用蓝牙输出时，还会在内存中按地址或名称匹配系统蓝牙报告。报告可能列出其他设备。DuoEar 不保存这份报告或电量历史。主窗口可见时，应用还会通过系统 IOKit 可选接口读取配件电源状态，按唯一耳机名称和系统分组匹配充电盒。不会发起蓝牙配对。该接口未在公开头文件中声明，系统变化时可能只显示上次上报的电量。

设备图来自系统电脑图标、音频设备提供的本地系统图标和应用绘图代码。不会上传图片、访问图片网址，也不从 USB 面板提取图片。

USB 只接入一台 iPhone 时，应用可通过 ImageCaptureCore 匹配本机 USB 端口和系统报告的电量。此路径不打开媒体会话、不请求照片内容。没有数据时显示破折号。

「设置 → 隐私 → iPhone 电量」可开启或关闭增强读取。全新安装默认关闭。开启后，应用仅调用本机 Homebrew 安装的 libimobiledevice 中的 idevice_id、idevicepair validate 和 ideviceinfo。查询 USB 列表、校验现有信任关系，再读取电池数据。设备标识与 USB 序列号仅用于本次比对，不写入命令参数或电量历史。可选工具通过本机设备服务工作，DuoEar 不保存配对密钥。工具清单、可执行文件路径与内容的摘要用于确认组件版本。关闭后移除确认记录，正在执行的查询可能短暂继续，其结果会丢弃。基础音频功能不依赖这些工具。

## 本机保留什么

应用偏好会记住引导和关窗选择、连线与位置、音量和静音、所选应用名称与标识、微信模式、通话降音及播放保护设置。确认或绑定设备后，还可能保存设备名称、耳机标识和自动播放确认。

设置或使用手机自动绑定时，应用会读取 USB 序列号用于核对身份。绑定和自动播放记录使用 USB 序列号及音频设备标识的摘要。摘要仍能关联同一台设备。请勿公开偏好文件或备份。

## 单独恢复关窗询问和设置备份

停止后可在「设置 → 隐私」点「恢复关窗询问…」，清除空闲与采集两种选择，不影响绑定。双手机声道峰值仅供本地显示，不写入反馈摘要。

用户主动导出或恢复 .duoear 文件时，本机使用硬件 UUID 和用户编号进行兼容性校验，不把原值写入文件。备份包含基础接线、音源音量和界面模式，不能证明文件来源，且内容未加密。请存放在本机非同步目录，不要公开。导入不恢复系统权限、设备信任或插线自动播放确认。移除应用或清除设置不会删除已导出的文件。

## 如何取消自动播放或清除设置

要保留设备绑定又避免下次插线自动开播，请先停止采集，再选择「设置 → 隐私 → 撤销自动播放确认」。只有应用空闲且存在确认记录时才能操作。设备绑定、USB 自动启用、播放保护、连线和音量保留。下次按原绑定成功手动开始后，可重新允许自动播放。

关闭「插线时自动启用手机音频」会移除手机绑定和插线自动播放确认，保留耳机恢复设置。已确认的耳机和严格保护的绑定单独保存。关闭严格模式后也会保留其绑定。在「设置 → 自动连接 → 耳机播放」可选「手动」「原耳机续播」或「绑定并续播」。选择手动可持续停用自动续播。离开「绑定并续播」须确认解除耳机自动播放绑定和插线播放许可，防外放绑定仍保留。

多应用分流中，若未指定自动播放耳机且未主动关闭恢复，DuoEar 可为本次会话记住已确认的耳机。使用手机时还会核对本次 USB 身份和音频输入。该临时记录不授予重启应用或新插线后自动采集的权限。手动停止会结束本次会话。

要重置本版本的应用偏好，先停止采集，再到「设置 → 隐私 → 清除设置并退出」确认。下次启动会重新引导，严格模式默认关闭。此操作不撤销系统授权、不解除内建静音，也不删除剪贴板、系统诊断记录或外部备份。

## 分享前先看一眼

「? → 声音诊断 → 诊断摘要」展示打开时的版本、系统主版本、采集范围、麦克风权限、输出类型、保护、连线、信号和音量状态，每台手机分别列出信号和可用的输入采样率、本次缓冲欠载及溢出次数，不含音频、设备名、应用名、标识、路径或原始错误。无信号不能单独证明权限被拒绝。

预览不会写入剪贴板。点「复制」会替换本机剪贴板内容，其他本机应用可能读取或保存它。是否发送由你决定。普通界面截图和系统日志可能含有个人信息，反馈时优先使用核对过的摘要。

## English summary

DuoEar can read battery status locally. The optional enhanced USB reader requires explicit confirmation. A single connected iPhone with no route is excluded at start. In dual mode both inputs are used. Mac-only sessions do not open a microphone. Selected Mac sources remain under capture even without an audible connection. Stopping ends capture. Optional local USB measurements contain only time, signal presence, rates and buffer counters. Independent app cards store their app identifiers, names and routing preferences locally. Audio is processed in memory on your Mac. DuoEar does not save recordings or upload audio, settings or diagnostics. Microphone access reads wired iPhone playback. System audio access captures Mac playback without recording the screen. WeChat can bypass routing in direct mode or join a selected app in follow mode.

Muting audio, clearing connections or closing the window can leave capture running. Pause private media, then stop capture or quit with ⌘Q. Other apps may resume direct playback. Strict mode covers DuoEar’s bound output and the built-in speakers. It does not cover external speakers or direct output from other apps. Quitting leaves the built-in mute in place.

DuoEar checks its install location. An empty temporary lock file helps prevent duplicate instances for the same user and app identifier. The file can remain after exit. Even when idle, it can check device, battery and process activity locally. Preferences can include device names, identifiers, stable USB and audio identifier digests, selected app, wiring and levels.

Under Settings → Privacy, choose 撤销自动播放确认 to revoke autoplay approval while keeping device bindings. A successful manual start can renew approval. To reset app preferences, stop capture and select 清除设置并退出. This leaves system permissions and backups intact. Revoke permissions in macOS Privacy & Security. After a detected microphone revocation, grant access again and start manually once.

Review the diagnostic summary before copying. Copy replaces the local clipboard. Other local apps may read it. DuoEar does not send the summary.

## 输入核对与异常恢复

DuoEar 不会只凭设备名称判断 iPhone 音源。绑定后使用物理 USB 身份与已确认音频输入的标识摘要核对，分别存储硬件绑定和自动播放确认。撤销自动播放或发生音频超时不会删除已有的硬件绑定。关闭手机自动连接会移除对应的双摘要关联。

记录损坏或与保存的采集范围冲突时，应用会记住需要重选的状态，暂时静音两路并阻止开始，直至明确重选。系统音频服务超时时，应用停止提供新的播放样本，等待确认采集释放。若显示「停止未确认」，请暂停源媒体。恢复后必须手动开始。
