**简体中文** · [English](README.en.md)

# DuoEar · 一副耳机，同时听两台设备

**左耳听 Mac，右耳听 iPhone。** 拖一条线，就能让其中一路回到双耳立体声。也可以混在一起听，每路音量单独调。

**[戴上耳机，在线试听](https://xilaiwang.github.io/DuoEar/#listen)**　·　[检查适配与下载](https://xilaiwang.github.io/DuoEar/#download)

调低音量，点「开始试听」。听到**左耳风铃、右耳海浪**后，试试交换左右，或划断一根线。网页无需安装，不读取设备音频。

<p align="center">
  <a href="https://xilaiwang.github.io/DuoEar/#listen"><img src="docs/images/routing.gif" width="540" alt="DuoEar 正式界面预览，设备数据和指针操作为模拟。点击图片进入网页试听。"></a>
</p>

蓝牙耳机只连 Mac。想听手机，把 iPhone 用**一根 USB 数据线**接到 Mac，启用音频后保持插线。手机不用装 App。**只听两个 Mac 应用？不用手机，也不用数据线。**

## 什么时候用得上？

- **图书馆里，手机收到一段视频。** Mac 的直播课还在继续。左耳留给老师，右耳听视频，听完不用把耳机切回去。
- **手机游戏开局了，电脑上的直播还没结束。** 游戏接双耳，保留左右声道。解说调小，只送到一侧。蓝牙和 USB 会有延迟，建议先试听。
- **两场比赛同时开球，静音哪一场？** 正在看的那场保留双耳立体声，另一场只接到右耳，音量调低一些。听到欢呼再切画面。两路要用不同应用，同一浏览器的标签页不能拆开。
- **两个人坐高铁，只带了一副耳机。** 你用左耳看 Mac 上的电影，同行的人用右耳听你 iPhone 里的播客。单耳会合并左右声道。分享前先关掉其他音源。

## 下载 Mac 版

打开「关于本机」确认 **Apple 芯片（M1 起或 A18 Pro）和 macOS 26.0 或更高版本**。不支持 Intel Mac。

分耳需要立体声蓝牙耳机，不限 AirPods。本轮使用 M3 MacBook Air 和 AirPods Pro，其他机型未逐款验证。[核对机型、耳机与 USB 输入](docs/USAGE.md)

> **两台 iPhone 同时输入仍是实验功能，已知可能断音。** 两轮短测未通过，两小时耐久未测。建议先用两个 Mac 应用，或一台 Mac 加一台 iPhone。

**[免费下载 DuoEar 0.23.3 Beta · ZIP](https://github.com/XilaiWang/DuoEar/releases/download/v0.23.3-beta.1/DuoEar-0.23.3-macOS-arm64.zip)**　·　[校验文件](https://github.com/XilaiWang/DuoEar/releases/download/v0.23.3-beta.1/SHA256SUMS)　·　[安装与更新](docs/INSTALL.md)

[构建 46](https://github.com/XilaiWang/DuoEar/releases/tag/v0.23.3-beta.1)，约 1.6 MB。已用 Developer ID 签名并通过 Apple 公证。校验 ZIP 后用访达解压，将 DuoEar 拖入「应用程序」。

## 声音会被录下来吗？

音频在 Mac 本地处理，不保存录音，不上传音频。处理 Mac 播放声需要「系统音频录制」权限。加入 iPhone 时还需「麦克风」权限，用于读取 USB 播放声。

剪线、静音或关窗后仍可能继续采集。先暂停播放器，再点「停止采集」或「停止采集与分流」。担心耳机断开后外放，可开启「严格防外放」。它会静音内建扬声器，退出后仍保持静音，不覆盖外接音箱或其他应用直出。[查看权限说明](docs/PRIVACY.md)

[图文上手](docs/USAGE.md)　·　[完整指南](docs/GUIDE.md)　·　[故障排查](SUPPORT.md)　·　[反馈](https://github.com/XilaiWang/DuoEar/issues/new/choose)　·　[私密安全报告](SECURITY.md)

个人和单位内部免费使用。此仓库提供应用下载与使用文档，自有源码及再分发权利保留。详见[使用许可](LICENSE)和[第三方声明](Licenses/NOTICE.md)。
