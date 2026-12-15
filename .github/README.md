# 滨江狂飙 · 网商路 599 号

**[开始游戏 ↗](https://hsiaosiyuan0.github.io/binjiang-drive/)**　·　[下载单文件离线版](https://github.com/hsiaosiyuan0/binjiang-drive/raw/refs/heads/main/index.html)

从杭州滨江的网商路出发，开过时代大道，沿钱塘江看日落。可以自由驾驶、骑行、步行和拍照，也可以接取九个城市委托，解锁车辆和涂装。

建议用支持 WebGL 2 的桌面版 Chrome 和键盘鼠标游玩。单文件大小约为 79.5 MB。进入主菜单后按回车开始，默认车为冰蓝色极氪 001。走近车门按 **F** 上车。

按住 **W** 逐渐加速，松开后滑行。不同车型的动力和松电门减速力度不同。按住 **S** 刹车，停稳后松开再按 **S** 才能后退。雨天和雨后要提前减速。车辆动力按代表版本和同级车型估算，制动距离仅适用于游戏。

启动时可以查看当前步骤、总进度和已用时间。超过 12 秒没有新进度会出现黄色提示，恢复后自动继续。若出现红色错误提示，请按页面建议处理，或展开「查看错误详情」。

手动驾驶纯电车时，按 **Esc → 游戏设置 → 纯电车电门响应** 可选择标准、柔和或灵敏。速度表下方黄条向右表示驱动，绿条向左表示回收。响应曲线参考不同车型的驾驶特点，具体时间为游戏设定。

在自由探索中，按 **F** 可换乘路边或停车场的车。遇到行驶中的车，按一次 **F** 让它减速，留在车旁等待停车上车。再次按 **F** 可取消。驾驶时先停稳再按 **F** 下车。按 **G** 进入车库，拖动旋转、滚轮缩放、按 **L** 试灯，选中其他车型后点击「驾驶此车」。

路边的共享自行车和电瓶车都可以骑。走近后按 **F**，也可在 **G** 车库中选中两轮车，点击「骑上这辆车」。行驶中按 **F** 会先刹停再下车。两款车采用项目自建的参数化 CAD 模型，经 Blender 转换后在 WebGL 中渲染。电瓶车的短鞍座、低踏板和独立后架参考了[九号 F90 实车](https://k.sina.com.cn/article_2049465301_7a285bd5055017cma.html)，车身尺寸参考了[F 系列说明书](https://imgs3.58moto.com/file/20250213/20250213153107_in81.pdf#page=26)。未取得原厂 CAD。

自由驾驶纯电车时，按 **M** 打开地图，点击路面或目的地列表，再按 **T** 开启自动驾驶。没有终点时按 **T** 也能打开地图。车辆沿地面道路行驶，遇到信号灯、行人和前车会减速等候，到达后停稳。用 **WASD**、**空格** 或 **T** 接管。委托中由玩家驾驶。

撞车时，碰撞位置、两车质量和相对速度会影响偏转、滑移和车损。受损位置会保留擦痕和压痕。按 **G** 进入车库，可花金币维修当前车辆。

| 操作 | 按键 |
| --- | --- |
| 步行、驾驶和骑行 | W / A / S / D |
| 制动、倒车或向后推车 | 按住 S 制动，停稳后松开再按 S 后退 |
| 自行车加力、两轮车急刹 | Shift / 空格 |
| 取出或收回背包键盘 | 步行时按 K |
| 空手或键盘连击 | 按住 Q 或锁定鼠标后按住左键，连续命中同一人三次可击倒 |
| 叫停并拉出司机 | 点按 B，按住 B 则在拉出司机后接三连击。叫停或走向车门时再按 B 可以取消 |
| 纯电车自动驾驶 | M 选终点，T 启停，WASD 或空格接管 |
| 奔跑 | Shift |
| 跳跃、驾驶时拉手刹 | 空格 |
| 上下车、换乘 | F |
| 切换驾驶视角 | C |
| 地图、任务、车库 | M / J / G |
| 拍照模式、保存照片 | P / 回车 |
| 暂停、设置、导入或导出存档 | Esc |

高画质下步行和跑步默认使用全分辨率时域抗锯齿。按 **Esc → 游戏设置 → 高画质步行抗锯齿** 可切换到多重采样。驾驶、骑行和拍照沿用原有渲染方式。

存档保存在当前浏览器里。网页版和本地离线版的存档彼此独立，换设备或切换版本时可通过暂停菜单转移存档。

自由探索时，步行靠近有司机的地面小汽车，看到 **B** 提示再操作。车辆会先停稳，人物会绕到驾驶门。驾驶门被挡住时，先换一辆车。空车、公交和高架车流不触发这个动作。

先按 **K** 取出背包里的键盘，再按住 **B**，角色会自动收起键盘腾出双手，拉出司机后重新取出键盘。三次命中会依次显示 **Ctrl、Alt、Del**，无需真的按这三个键。按 **F** 仍可正常上车。

空手按住 **Q** 时，角色左右交替出拳。取出键盘再按住 **Q**，会看到横摆、回带和双手收尾。命中时会弹出立体键帽。不同角色会惊跳、缩身、跳步、摆臂、侧转或屈膝。同一种反应也会因人而异。

## 街景和车流

模拟交通包含极氪 001、007、7X，特斯拉 Model 3 经典款和焕新版、Model Y 焕新版，吉利帝豪 L 雷神 Hi·P、EX5，长安 UNI-V，一汽丰田 bZ3 和美规卡罗拉双擎。另有巡游出租和公交。这 13 种车都可驾驶。车流分布和网约车用途为游戏设定，部分车型与杭州在售版本有差异。

11 款品牌车身根据社区作者标注的 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 许可改编，已调整比例、网格、材质、灯组及车轮，并为驾驶添加车门、雨刷和游戏仪表。车身没有经过厂商认证。天空来自 [Poly Haven](https://polyhaven.com/license)。逐车作品链接、作者及改动见 `index.html` 源码中「社区车模改编」和特斯拉署名段落。

<details>
<summary>查看 11 款车的原作和署名</summary>

| 交通车辆 | 原作 | 作者及上游改编者 |
| --- | --- | --- |
| 极氪 001 | [Zeekr 01](https://sketchfab.com/3d-models/zeekr-01-8177774dcb3840bfa22001ac8ff64450) | MattDoesBlender |
| 吉利帝豪 L 雷神 Hi·P | [Geely Dihao](https://sketchfab.com/3d-models/geely-dihao-f910006af4bc436688042799e0dcd4b7) | MattDoesBlender |
| 极氪 7X | [Zeekr 7X 2025](https://sketchfab.com/3d-models/zeekr-7x-2025-665a30d4c74048e4aec4749411844062) | ItsDiyor |
| 一汽丰田 bZ3 | [Toyota bZ3 2023](https://sketchfab.com/3d-models/toyota-bz3-2023-8c29a963460e44e09b6878847a2cc0ea) | zapkolenko07 |
| 极氪 007 | [Zeekr 007](https://sketchfab.com/3d-models/zeekr-007-5b713ab10a3d41ebb379b4073c19ce21) | MattDoesBlender |
| 长安 UNI-V | [CHANGAN UNI-V](https://sketchfab.com/3d-models/changan-uni-v-b8cfa600722c4d408fe43aceae97cc15) | GARAGISTA |
| 特斯拉 Model Y 焕新版 | [Tesla Model Y 2025](https://sketchfab.com/3d-models/tesla-model-y-2025-a66f7673a09d4fcb84d37111433f05a9) | joyemeng / PREEDA NEXT / SkillBay |
| 吉利 EX5 | [GEELY EX5 2026](https://sketchfab.com/3d-models/geely-ex5-2026-e371c22f36454caca4eb076574c08f1e) | GARAGISTA |
| 特斯拉 Model 3 经典款 | [Tesla M3 model](https://sketchfab.com/3d-models/tesla-m3-model-3a602469d7874d1397efa67182198705) | wintrez |
| 丰田卡罗拉双擎 2023 美规 | [2023 Toyota Corolla Hybrid](https://sketchfab.com/3d-models/2023-toyota-corolla-hybrid-cd2f6b34664442ad906a40bd00136881) | tonielpro520 |
| 特斯拉 Model 3 焕新版 | [2024 Tesla Model 3 + Interior](https://sketchfab.com/3d-models/2024-tesla-model-3-interior-61ddcbdbd3854c239e0c95bf60b00022) | tonielpro520 |

</details>

## 关于这个仓库

这是《滨江狂飙》的发布仓库。游戏代码、模型、材质、地图和声音都已打包在 `index.html` 中。下载后用浏览器打开即可离线游玩。

道路、建筑、车辆和车流经过游戏化处理，场景仅供游戏探索。地图数据 © [OpenStreetMap 贡献者](https://www.openstreetmap.org/copyright)，采用 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)。渲染使用 [Three.js](https://threejs.org/)，MIT 许可随游戏文件提供。
