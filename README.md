**简体中文** · [English](README.en.md)

<h1 align="center"><img src="docs/images/duoear.png" width="52" align="absmiddle" alt=""> DuoEar</h1>

<p align="center">
  <strong>一副耳机，左耳听 Mac，右耳听 iPhone。</strong><br>
  只用 Mac 也能让一场比赛保留双耳立体声，另一场调小，只送到右耳。
</p>

<p align="center">
  <a href="https://xilaiwang.github.io/DuoEar/#listen"><img src="docs/images/listen-zh.svg" width="130" alt="戴耳机试听"></a>
  <a href="https://xilaiwang.github.io/DuoEar/#download"><img src="docs/images/download-zh.svg" width="154" alt="检查适配与下载"></a>
</p>

<p align="center">
  调低音量，点动图试听风铃和海浪。<br>
  <a href="https://xilaiwang.github.io/DuoEar/#listen"><img src="docs/images/routing.gif" width="520" alt="DuoEar 接线演示，设备和指针操作为模拟。点击打开有声试听。"></a>
</p>

## 什么时候值得用 DuoEar？

Mac 本来就能让多个应用同时出声。如果两路声音可以混在一起听，**直接用 Mac 就够了**。一只耳机听手机、电脑开外放也能同时听，只是同屋的人也能听到电脑声。

看两场比赛时，只调低第二场的音量，两边还是都能听到它的解说。用 DuoEar，你可以**给每一路选左耳、右耳或双耳，音量也分开调**，不用开外放。接双耳保留立体声，只接一耳时会把这一路的左右声道合在一起。

**整副蓝牙耳机只连 Mac**，由 Mac 分配左右声道。听两个 Mac 应用无需手机。加入 iPhone 时，要用 **USB 数据线**连接 Mac，启用 USB 音频并保持插线。手机无需装 App，耳机也无需双连。

## 五个场景，怎么接线？

打开[网页试听](https://xilaiwang.github.io/DuoEar/#listen)，切换「普通播放」和「DuoEar」听区别。示例音由浏览器本地合成，无需安装，也不读取设备音频。

- **直播课和视频**　图书馆里，左耳继续听 Mac 上的课，右耳听 iPhone 刚收到的视频。
- **游戏和直播**　手机游戏接双耳，保留脚步声的方向。把 Mac 直播调小，只接左耳。USB 和蓝牙都可能引入延迟。
- **两场比赛**　主看的那场接双耳，另一场只在右耳小声播。听到动静再切画面。用两个能分别选中的 Mac 应用，同一浏览器的标签页无法拆开。
- **两人分享**　旅途中一人一只耳机，你看电影，同行的人听播客。先暂停其他音源，部分应用可能直接出声。
- **专心工作**　双耳听雨声，把聊天应用调小，只接右耳。需能单独选中该应用，系统通知可能不跟随。

## 下载 Mac 版

打开「关于本机」确认 **Apple 芯片（M1 起或 A18 Pro）和 macOS 26.0 或更高版本**。不支持 Intel Mac。

分耳需要立体声蓝牙耳机，不限 AirPods。本轮使用 M3 MacBook Air 和 AirPods Pro，其他机型未逐款验证。[核对机型、耳机与 USB 输入](docs/USAGE.md)

> **两台 iPhone 同时输入仍是实验功能，已知可能断音。** 两轮短测未通过，两小时耐久未测。建议先用两个 Mac 应用，或一台 Mac 加一台 iPhone。

**[免费下载 DuoEar 0.23.3 Beta · ZIP](https://github.com/XilaiWang/DuoEar/releases/download/v0.23.3-beta.1/DuoEar-0.23.3-macOS-arm64.zip)**　·　[校验文件](https://github.com/XilaiWang/DuoEar/releases/download/v0.23.3-beta.1/SHA256SUMS)　·　[安装与更新](docs/INSTALL.md)

[构建 46](https://github.com/XilaiWang/DuoEar/releases/tag/v0.23.3-beta.1)，约 1.6 MB。已用 Developer ID 签名并通过 Apple 公证。校验 ZIP 后用访达解压，将 DuoEar 拖入「应用程序」。手机上可在[下载区](https://xilaiwang.github.io/DuoEar/#download)复制链接，回到 Mac 再打开。

## 声音会被录下来吗？

音频在 Mac 本地处理，不保存录音，不上传音频。处理 Mac 播放声需要「系统音频录制」权限。加入 iPhone 时还需「麦克风」权限，用于读取 USB 播放声。

剪线、静音或关窗后仍可能继续采集。先暂停播放器，再点「停止采集」或「停止采集与分流」。

**停止分流或切换设备时，原播放器可能恢复外放。**「严格防外放」会静音内建扬声器，退出后仍保持静音。外接音箱、显示器、手机和其他应用直出不在保护范围内。[查看权限说明](docs/PRIVACY.md)

[图文上手](docs/USAGE.md)　·　[完整指南](docs/GUIDE.md)　·　[故障排查](SUPPORT.md)　·　[反馈](https://github.com/XilaiWang/DuoEar/issues/new/choose)　·　[私密安全报告](SECURITY.md)

个人和单位内部免费使用。此仓库提供应用下载与使用文档，自有源码及再分发权利保留。详见[使用许可](LICENSE)和[第三方声明](Licenses/NOTICE.md)。
