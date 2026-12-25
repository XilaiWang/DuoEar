# DuoEar 0.23.3 Beta · 第三方代码说明

以下两份上游许可与本说明随源码和应用包一同提供。

## SplitEar

Copyright (c) 2026 Rabbi

[固定版本](https://github.com/M-Rebbi/SplitEar/tree/df26c002df5f10d1221d123276aa91cb1736d86c) · [完整 MIT 许可](SplitEar.txt)

DuoEar 直接使用了 SplitEar 的 AppOwner.swift。Discovery.swift 保留了 CoreAudioHelpers.swift 的多段代码。MacEngine.swift 基于 RouteEngine.swift 和 CoreAudioHelpers.swift 改写，涉及进程采集、临时聚合设备及音频处理。

## iPhone Audio

Copyright (c) 2026 productdevbook (https://productdevbook.com)

[固定版本](https://github.com/productdevbook/iphone-audio/tree/7d9219a99f30dc807ee75fe366b6be9b3c0150ee) · [完整 MIT 许可](iphone-audio.txt)

PhoneEngine.swift 改编了 USB 音频输入筛选和双 AVAudioEngine 方案，另行实现立体声缓冲与分耳增益。AutoUSB.swift 采用了上游的 USB 设备识别逻辑。

本说明记录第三方代码来源。DuoEar 二进制允许个人免费使用及单位内部免费使用，自有源码和对外分发权利保留。详见 [DuoEar 使用许可](DuoEar.txt)。可选虚拟设备 BlackHole 2ch 需由用户另行安装，本软件包不含其驱动或源码。

## 本机可选组件与设备图

DuoEar 不打包或链接 libimobiledevice。用户另行安装并明确启用后，应用可运行该组件的命令行工具读取已信任 USB 设备的电量。该组件及其依赖适用各自的许可。

设备卡片的左右耳及备用图形由应用绘图代码生成。电脑与部分音频设备图标由系统在运行时提供。程序包不含从系统提取的 Apple 设备图片。产品名称只用于识别兼容设备。
