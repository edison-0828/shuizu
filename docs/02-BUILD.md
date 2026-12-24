# 0.5 · 自由建造

[操作指南](../prototype/README.md) · [3D 路线](3D-ROADMAP.md) · [上阶段展缸](01-TANKS.md)

## 玩家体验

普通展缸、地板、九款家具与六种缸内造景在同一次装修中共享撤销和重做。预览能切换昼夜与视角。编辑暂停营业，确认后重算游客路线。公共鲸鲨缸、售票处和边缘固定装饰属于大厅建筑。

| 项目 | 规则 |
|---|---|
| 地板 | 本厅石纹、柚木、白贝、碧玉、星砂、花砖。单笔连续铺设只占一步。 |
| 绿植 | 棕榈、绣球和蕨丛。叶尖在着色器中摆动。 |
| 座椅 | 长椅、软座、花园椅。转向后使用新的三格占地与正面休息点。 |
| 灯光 | 铜灯、水母灯、晶灯。地面光色跟随灯具和展缸。 |
| 缸内造景 | 红珊瑚、紫珊瑚、水草、海藻、礁石和卵石。保存缸内相对坐标和尺寸，圆柱缸按可用半径约束。 |
| 方案 | 每厅三份。只保存摆放和造景。换缸后原编号无法匹配时拒绝套用。框选复制地板及完全位于区域内的家具。 |

## 样板验收

初始示例馆 520 金。贝壳广场围绕罗盘铺设白贝与碧玉，结算 469 金，美观 72。星光长廊将长缸转向中轴，用花砖和白贝铺路，结算 504 金，美观 71。两者均使用十二件可回收家具，实付金额扣除本厅已有库存。载入样板是一个可撤销操作。

## 数据与工程

- [project.ts](../prototype/src/building/project.ts) 独立保存展厅草稿。每次提交检查展缸编号、修订号、可用余额和通道，按最终布局与已购库存之差计价。持久化成功后替换运行态。方案单独保存，取消装修仍保留主动保存的方案。
- [grid.ts](../prototype/src/building/grid.ts)、[geometry.ts](../prototype/src/tanks/geometry.ts) 和 [map.ts](../prototype/src/simulation/map.ts) 统一落格、占地和朝向。旧展缸与家具省略 turn 时按 0 处理，四种朝向依次朝入口、右、后、左。奇数宽以中央列为锚，偶数宽以中间偏左一列为锚，行号取底边。原版存档不回写。
- [tools.ts](../prototype/src/building/tools.ts) 和 [gestures.ts](../prototype/src/building/gestures.ts) 分离操作与指针。第二指落下时丢弃未完成的单指操作。编辑器用正交相机与地面或底砂平面求交。
- [view.ts](../prototype/src/building/view.ts)、[furniture.ts](../prototype/src/building/furniture.ts)、[reef.ts](../prototype/src/building/reef.ts) 和 [marble.ts](../prototype/src/hall/marble.ts) 负责画面。家具共享同款网格与材质。地板和光照由纹理更新。缸内造景与鱼体分别刷新。
- [designer.ts](../prototype/src/ui/designer.ts)、[buildSkin.ts](../prototype/src/ui/buildSkin.ts) 负责横屏控件。[presets.ts](../prototype/src/building/presets.ts) 放示例模板。

## 测试与边界

在 prototype 执行 npm run build 和 npm test。逻辑用例 [layout.cjs](../prototype/tests/layout.cjs) 覆盖四个朝向、四种规格、收费、路径、库存、区域复制、历史分支、重载和并发保护。浏览器用例见 [build.cjs](../prototype/tests/build.cjs) 与 [buildTouch.cjs](../prototype/tests/buildTouch.cjs)，另跑 0.3 和 0.4 回归。桌面 Chromium 验证 1280×720、844×390 与 390×844 自动转向，使用临时存储。TapTap 真机帧率、长时间发热和后台恢复仍需设备验证。下一阶段按 0.6 接入钓鱼、投喂与繁育。
