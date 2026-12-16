# 滨江狂飙 · 网商路 599 号

**[开始游戏 ↗](https://hsiaosiyuan0.github.io/binjiang-drive/)**　·　[下载单文件离线版](https://github.com/hsiaosiyuan0/binjiang-drive/releases/download/v32/index.html)

从杭州滨江的网商路出发，开过时代大道，沿钱塘江看日落。可以自由驾驶、骑行、步行和拍照，也可以接取九个城市委托，解锁车辆和涂装。

建议用支持 WebGL 2 的桌面版 Chrome 和键盘鼠标游玩。单文件大小约为 115.4 MB。进入主菜单后按回车开始，默认车为冰蓝色极氪 001。走近车门按 **F** 上车。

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
| 出拳、踢腿、近身锁技 | Q / X / R，直接出招，可混合输入 |
| 自动连招 | 按住 Q 自动衔接，按住 X 连踢。锁定鼠标后可用左键和右键 |
| 拉下骑手或拉出司机 | 点按 B，按住 B 自动接三连击。叫停或走近时再按 B 可以取消 |
| 有线鼠标、键帽连发、彗星 RPG | 步行时按 U / I / O，按 Q 或锁定鼠标后按左键使用 |
| 临时瞄准 | K 取出近战键盘后按住右键，松开恢复近战 |
| 键盘御剑飞行 | N 起降，WASD 移动，空格上升，Shift 下降，C 切换视角，R 返回起飞点 |
| 纯电车自动驾驶 | M 选终点，T 启停，WASD 或空格接管 |
| 奔跑 | Shift |
| 跳跃、驾驶时拉手刹 | 空格 |
| 上下车、换乘 | F |
| 切换驾驶视角 | C |
| 地图、任务、车库 | M / J / G |
| 拍照模式、保存照片 | P / 回车 |
| 拍照时切换 18 个机位 | ← / → |
| 步行拍照时切换人像、换人、选择表情 | H，V，← / → |
| 暂停、设置、导入或导出存档 | Esc |

高画质下步行和跑步默认使用全分辨率时域抗锯齿。按 **Esc → 游戏设置 → 高画质步行抗锯齿** 可切换到多重采样。驾驶、骑行和拍照沿用原有渲染方式。

存档保存在当前浏览器里。网页版和本地离线版的存档彼此独立，换设备或切换版本时可通过暂停菜单转移存档。

自由探索时，靠近自行车或电瓶车骑手，按 **F** 请对方停车让车，按 **B** 把骑手拉下来，按住 **B** 自动接三连击。骑手和玩家被行驶中的车辆撞倒后会自行起身，靠近倒下的两轮车按 **F** 可以扶起骑走。

空手时，**按住 Q** 可自动衔接拳击和腿法。对方仍在近处时，最后一段会接柔术锁技，距离拉开时改用腿法。也可以直接按 **Q** 出拳、**X** 踢腿、**R** 近身锁技。动作结束前可以提前输入接下来的两招。按住 **X** 连踢。空手时，锁定鼠标后左键对应 Q，右键对应 X。

**人物与动作**　主角用 [Kunoichi](https://grab3d.com/models/characters/kunoichi/) 的头部和高马尾，搭配 [Mint 短袖身体](https://mint.gg/free-3d-models/t-pose-female-character)、深色牛仔裤、运动鞋和琥珀色背包。绿夹克路人的盘发与面部来自 [Woman Base Mesh](https://grab3d.com/models/characters/woman-base-character/)。灰衫路人使用 [Man in T-Shirt and Jeans](https://grab3d.com/models/characters/man-in-t-shirt/) 全身模型，手指会随跑步收拢。三款 Grab3D 造型按镜头距离调节绘制面数。

**步行与冲刺**　步速升高时，主角的双脚逐渐向身体中线靠拢。支撑腿随重心转移，摆动腿屈膝回收。裤腿在膝前保留弧度，膝后和裤脚有布褶，抬脚能看见分区鞋底。

**四人近景**　三款 Grab3D 造型的眼睑和视线使用原贴图，眉颊和口型由游戏驱动。[男通勤者](https://mint.gg/free-3d-models/east-asian-man-head)沿用原有头模、分层发束和 [HumanForge 收录的 MakeHuman / MPFB 资产](https://github.com/abdulrehman043/humanforge/tree/v0.5.0/assets/human) 制作的眼球与表情形变。

**人像模式**　步行时按 **P** 进入拍照，再按 **H** 切到主角近景。按 **V** 或点击「换人」依次查看这四个人物。按 **← / →** 或点击按钮切换自然、微笑、专注和说话（无声）。用鼠标左键拖动旋转，滚轮缩放，按 **F** 切换景深，按回车保存 JPG。再按 **H** 恢复自由取景，按 **P** 或 **Esc** 返回游戏。

**近身锁技**有回旋、凌空、滑步三套双人动作。每次成功接住对手才会轮换，靠墙时会收小动作。击中时能看到对方的身体反应和从嘴边飞出的食物碎屑。普通击倒后可以起身，生命值耗尽后约两秒退场。

**背包外设**可以直接切换。按 **U** 取出有线鼠标，按住 **Q** 连续甩线。按 **I** 切换键帽连发，16 颗用完后自动回填。按 **O** 切换彗星 RPG。按同一个道具键可以收回。点击游戏画面锁定鼠标后，左键也能使用道具。用 **K** 取出近战键盘后，按住右键可以临时瞄准，松开就回到近战。

**彗星 RPG** 是独立的科幻道具。按 **O** 取出时键盘会收起。直接命中可破坏的建筑会触发楼层下落、烟尘和瓦砾碰撞。部分共用裙楼的楼体会一起坍塌，废墟保留到本局结束，重新开局复位。受损车辆可以在车库维修，树木的火焰会自行熄灭。

自由探索时，步行按 **N** 踏上背包里的 68 键键盘起飞。手里已有键盘时，它会移到脚下。**W / S** 前进、制动和后退，**A / D** 转向，**空格 / Shift** 升降，**C** 切换远近。松开移动键会逐渐悬停。再按 **N** 自动降落，降落途中可再按一次取消。落点被挡时换个位置，或按 **R** 返回起飞点。空中存档从起飞点恢复。

自由探索时，步行靠近有司机的地面小汽车，看到 **B** 提示再操作。车辆会先停稳，人物会绕到驾驶门。驾驶门被挡住时，先换一辆车。空车、公交和高架车流不触发这个动作。

先按 **K** 取出背包里的键盘，再按住 **B**，角色会自动收起键盘腾出双手，拉出司机后重新取出键盘。三次命中会依次显示 **Ctrl、Alt、Del**，无需真的按这三个键。按 **F** 仍可正常上车。

连续点按 **Q** 时，角色左右交替出拳。取出键盘再按住 **Q**，会看到横摆、回带和双手收尾。命中时会弹出立体键帽。不同角色会惊跳、缩身、跳步、摆臂、侧转或屈膝。同一种反应也会因人而异。

## 街景和车流

模拟交通包含极氪 001、007、7X，特斯拉 Model 3 经典款和焕新版、Model Y 焕新版，吉利帝豪 L 雷神 Hi·P、EX5，长安 UNI-V，一汽丰田 bZ3 和美规卡罗拉双擎。另有巡游出租和公交。这 13 种车都可驾驶。车流分布和网约车用途为游戏设定，部分车型与杭州在售版本有差异。

11 款品牌车身根据社区作者标注的 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 许可改编，已调整比例、网格、材质、灯组及车轮，并为驾驶添加车门、雨刷和游戏仪表。车身没有经过厂商认证。天空来自 [Poly Haven](https://polyhaven.com/license)。逐车作品链接、作者及改动见 `docs/index.html` 源码中「社区车模改编」和特斯拉署名段落。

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

按 **P** 进入拍照模式，按 **← / →** 切换机位。前五个机位在网易杭州一期，接下来五个在二期。打开地图也能分别导航到网商路 599 号和 399 号。按 **P** 或 **Esc** 返回原处。浏览地标只移动相机，不会改变行程。

本版包含 1,692 个来自 OpenStreetMap 的建筑轮廓和 1,698 个按地块补建的楼体。网易园区依据[一期地块](https://www.openstreetmap.org/way/154117674)、[二期地块](https://www.openstreetmap.org/way/363761487)、[园区实拍](https://m.inven.co.kr/webzine/wznews.php?idx=303480&l=177928&p=416)和[二期工程资料](https://ziliao.co188.com/p62502681.html)重建。楼高、附楼外观和门区细节为近似值。部分商户名称来自历史照片。游戏内的路口指引仅适用于游戏路网。

网页版从 `docs/` 加载游戏和资源包。要离线游玩，请下载 [v32 单文件版](https://github.com/hsiaosiyuan0/binjiang-drive/releases/download/v32/index.html) 并用浏览器打开。文件包含游戏代码、模型、材质、地图和声音。

道路、建筑、车辆和车流经过游戏化处理，场景仅供游戏探索。地图数据 © [OpenStreetMap 贡献者](https://www.openstreetmap.org/copyright)，采用 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)。渲染使用 [Three.js](https://threejs.org/)，MIT 许可随游戏文件提供。
