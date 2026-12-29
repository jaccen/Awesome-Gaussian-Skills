<a name="awesome-gaussian-skills"></a>
<div align="center">

<a href="https://jaccen.github.io/Awesome-Gaussian-Skills/?lang=zh"><img src="assets/ags-banner.png" width="100%" alt="Awesome Gaussian Skills"></a>

[English](README.md) · **简体中文**　/　[项目主页](https://jaccen.github.io/Awesome-Gaussian-Skills/?lang=zh) · [更新记录](https://github.com/jaccen/Awesome-Gaussian-Skills/commits/main/) · [Apache 2.0](LICENSE)

**查找 3DGS 论文，对比基线，再用 AI 技能设计下一组实验。**

[**检索 1,418 条研究记录**](https://jaccen.github.io/Awesome-Gaussian-Skills/methods.html?lang=zh) · [26 个类别](3dgs-methods-overview.md)　·　[**浏览 20 项 AI 技能**](https://jaccen.github.io/Awesome-Gaussian-Skills/skills.html?lang=zh)　·　[**打开 3D 工作台**](https://jaccen.github.io/Awesome-Gaussian-Skills/studio.html?lang=zh)

</div>

<a name="为什么选这个仓库"></a>
<a name="在线体验"></a>

## 快速开始

**手机能实时渲染动态场景吗？** 打开 2026 年 10 月的预印本 [Mobile-4DGS](https://jaccen.github.io/Awesome-Gaussian-Skills/methods.html?lang=zh#m=Mobile-4DGS)，在浏览器里试一试。

1. **体验场景。** 在[动态高斯示意](https://jaccen.github.io/Awesome-Gaussian-Skills/studio.html?lang=zh#showcase)中暂停火焰，旋转视角，拖动时间轴。这里用程序生成的粒子演示公式 19–22。[作者训练的火焰实景](https://xiaobiaodu.github.io/mobile-4dgs-project/render_steak/index.html)需要 WebGL 和 Hugging Face 网络连接。
2. **核对指标。** 作者在 N3DV 数据集上报告了 **47 FPS**（iPhone 14 A15 离屏渲染）、**0.945 SSIM** 和 **3.8 MB** 存储占用。单个场景在浏览器中的实际帧率因设备而异。[查看论文表 IV](https://arxiv.org/html/2610.05289v2#S5.T4)
3. **设计实测。** 把论文交给 AI 助手，使用[压缩与部署技能](https://jaccen.github.io/Awesome-Gaussian-Skills/skills.html?lang=zh#3dgs-compression-deploy)和下面这条指令。

```text
请读 Mobile-4DGS（arXiv 2610.05289v2）的表 IV。
与 OMG4 和 Real-Time4DGS 相比，
该方法在画质、帧率和存储占用上做了哪些取舍？
请为我的手机设计测试，分别测量离屏渲染和网页播放的帧率。
```

<a name="18-ai-驱动技能"></a>
<a name="可视化示例"></a>
<a name="-主推技能cg-paper-writing--全生命周期论文写作引擎"></a>

## 使用 AI 技能

在 **Claude Code** 中依次执行以下两条指令，安装含压缩与部署技能的工程包。科研和领域技能可[按需另装](.claude-plugin/marketplace.json)。

```text
/plugin marketplace add jaccen/Awesome-Gaussian-Skills
/plugin install gaussian-engineering@awesome-gaussian-skills
```

[其他安装方式](https://jaccen.github.io/Awesome-Gaussian-Skills/skills.html?lang=zh#install) · [全部技能文件](skills/)

| 任务 | 推荐入口 |
| --- | --- |
| 精读论文、选基线 | [论文阅读](skills/3dgs-paper-reader/) · [方法对比](skills/3dgs-method-compare/) |
| 验证研究想法 | [实验设计](skills/3dgs-experiment-planner/) · [研究评审](skills/research-expert-team/) |
| 排查伪影或训练失败 | [训练诊断](skills/3dgs-training-debugger/) · [代码审查](skills/3dgs-code-reviewer/) |
| 整理结果、撰写论文 | [论文写作](skills/cg-paper-writing/) · [中文稿](skills/cg-chinesepaper-writting/) · [英文稿](skills/cg-englishpaper-writting/) · [双语读写手册](https://jaccen.github.io/Awesome-Gaussian-Skills/reading-writing.html) · [图表示例](Test/) |

<details>
<summary><strong>工程部署、三维资产与智能体</strong></summary>

- **部署** · [压缩与部署](skills/3dgs-compression-deploy/) · [工程指南](skills/3dgs-engineering-guide/) · [可视化](skills/3dgs-visualizer/)
- **三维资产** · [CAD 与网格转换](skills/cad-mesh-3dgs/) · [NeRF 迁移](skills/nerf-to-3dgs-migrator/) · [铰接物体](skills/3dgs-articulated-reasoner/)
- **智能体** · [空间推理](skills/3dgs-spatial-agent/) · [MCP 渲染](skills/3dgs-mcp-renderer/) · [场景图谱](skills/ontology/) · [多智能体协作](skills/super-agent/)
- **成果整理** · [专利与软件著作权材料](skills/patent-software-ip/)

手动安装时，请将所需技能的整个目录连同参考文件一起复制到 AI 助手的技能目录。需要读取方法库的任务还需保留仓库副本。

</details>

<a name="-在线书籍空间与具身智能"></a>

## 阅读与实践

[**《深入理解空间智能与具身智能》**](https://jaccen.github.io/Awesome-Gaussian-Skills/spatial-embodied-intelligence.html) 共 13 章。可以从[高斯渲染原理](https://jaccen.github.io/Awesome-Gaussian-Skills/spatial-embodied-intelligence.html#ch2)、[机器人的空间记忆](https://jaccen.github.io/Awesome-Gaussian-Skills/spatial-embodied-intelligence.html#ch7)或[从采集到交付](https://jaccen.github.io/Awesome-Gaussian-Skills/spatial-embodied-intelligence.html#ch12)开始读。

[**在线工作台**](https://jaccen.github.io/Awesome-Gaussian-Skills/studio.html?lang=zh)可以预览示例场景，尝试用[文字](https://jaccen.github.io/Awesome-Gaussian-Skills/studio.html?lang=zh#text2word)或[图片](https://jaccen.github.io/Awesome-Gaussian-Skills/studio.html?lang=zh#img2gs)描述想要的模型。实际生成新资产需要接入第三方服务，可能产生费用。

<a name="研究创新要点"></a>

<details>
<summary><strong>适合组会讨论的 10 个研究问题</strong></summary>

以下想法来自过往的目录整理。创新性与实际效果仍需查阅相关工作并通过实验验证。

| 方向 | 待验证的问题 |
| --- | --- |
| 铰接物体 | 根据部件调整不透明度，能否减少关节运动时的颜色渗透？ |
| 机器人操作 | 刚性与支撑约束能否减少违反物理规律的三维流预测？ |
| 驾驶场景 | 在占用网格和高斯基元之间双向转换，能否让同一模型兼顾占用预测与视图渲染？ |
| 空间推理 | 约束求解器能否发现视觉语言模型回答中的几何错误？ |
| 空间记忆 | 机器人可以丢弃哪些场景图细节，同时保留回忆任务所需的信息？ |
| 接触动力学 | 可微接触求解器能否从物体运动中反推出摩擦参数？ |
| 触觉感知 | 在什么条件下，投影到场景中的接触图可以改善视觉几何估计？ |
| 导航 | 全景图像和空间关系图能否帮助智能体规划绕过尚未看见的障碍物？ |
| 合成监督 | 用 Three.js 渲染的场景能否提供可靠的空间训练标注？ |
| 跨模态迁移 | 双曲空间蒸馏能否把图像中的层次结构保留到点云中？ |

</details>

<a name="research-retrieval-tools--科研检索工具"></a>
<a name="项目结构"></a>
<a name="splatverse-studio短视频创作"></a>

## 集成方式

| 环境 | 使用方式 |
| --- | --- |
| 本地三维渲染 | 按[客户端配置](.marketplace/mcp-servers/client-configs.md)将 [MCP 服务](mcp-server/README.md)接入 Claude Desktop、Cursor 或 Cline。[默认启用 21 个工具](mcp-server/src/tools.ts)，另有 13 个实验接口尚未实现。 |
| 本地视频创作 | [SplatVerse Studio 安装指南](studio/README.md)介绍脚本、分镜与渲染。[Windows 启动脚本](scripts/start-all.ps1)在 5173 端口空闲时会终止占用 9842 和 10590 端口的进程。 |
| DeepSeek Harness | `dsh plugin --profile web add jaccen/Awesome-Gaussian-Skills` · [DSH 配置](cordis.patch.yml) |
| OpenClaw | 在仓库根目录运行 `bash scripts/setup.sh openclaw`，将全部技能复制到 `~/.openclaw/skills`。 |

<details>
<summary><strong>项目结构与科研检索工具</strong></summary>

[目录数据](data/) · [技能路由](agent-router/) · [输入输出约定](skills/_contracts/) · [评测](bench/) · [命令行工具](scripts/) · [网站源码](docs/)

[检索工具清单](integrations/research-tools/tools.lock.json)列出了 scholar-mcp、scihub-cli 和 research-fetch-skill 的上游仓库与固定版本。

[旧版长文档](https://github.com/jaccen/Awesome-Gaussian-Skills/blob/a6cbafd737575c433e542a0cd53ba0fbbc9c78fe/README_CN.md)保留了写作流程、历史路线图和更多示例。安装步骤与方法数量以当前版本为准。

</details>

<a name="知识库1356-方法26-类别"></a>
<a name="知识库1357-方法26-类别"></a>
<a name="最新动态2026-年-11-月"></a>
<a name="evidence-and-reliable-use"></a>

<!-- research-reliability:start -->
## 数据与核验范围

[2026 年 12 月 29 日的目录](data/catalog-stats.json)共 1,418 条记录，**1,311 条**有唯一的 arXiv 编号且已核对元数据，**107 条**仍需补充一手来源。录用情况请查会议或期刊官网，技术细节与实验数字请回到论文原文核对。

[按时间浏览近期论文](https://jaccen.github.io/Awesome-Gaussian-Skills/methods.html?lang=zh&sort=newest) · 12 月 29 日新增 61 条 arXiv 记录，包括提取带纹理网格的 [SemChartGS](https://arxiv.org/abs/2612.44729v1) 和评估车辆运动的 [MoDo](https://arxiv.org/abs/2612.40339v1)。简介依据作者摘要整理。关键词检索也覆盖数据集和下游应用，可能存在遗漏。

[主库 JSON](data/methods.json) · [CSV](3dgs-methods-overview.csv) · [论文阅读记录](data/paper-evidence/) · [核验覆盖情况](data/evidence-audit.json) · [数据知识产权登记证书](assets/data-ip-certificate.png)

<details>
<summary><strong>重新生成并校验目录</strong></summary>

修改 `data/methods.json` 后，在仓库根目录重新生成 CSV、网页方法库与索引。

```sh
python -m pip install -r requirements-dev.txt
python scripts/catalog_export.py
python scripts/validate_repository.py
```

公开版本离线检查标题、来源链接、核对日期与各份目录的一致性。本地有 arXiv 缓存时，还会逐条比对已核对的标题。

修改 MCP 服务后，可用 `npm install` 安装工作区依赖，再运行 `npm run test:build --workspace=mcp-server`。

</details>
<!-- research-reliability:end -->

<a name="路线图"></a>
<a name="star-历史"></a>

## 贡献指南

给读书会的同伴分享一份[筛选结果](https://jaccen.github.io/Awesome-Gaussian-Skills/methods.html?lang=zh&q=Mobile-4DGS)，也可以点 **Star** 收藏仓库。若发现记录有误，请[提交问题](https://github.com/jaccen/Awesome-Gaussian-Skills/issues/new)，附上论文链接和需要更正的字段。

[参与贡献](CONTRIBUTING.md) · [贡献者](https://github.com/jaccen/Awesome-Gaussian-Skills/graphs/contributors) · [MCP 路线图](docs/mcp-integration-roadmap.md) · [Star 历史](https://star-history.com/#jaccen/Awesome-Gaussian-Skills&Date)

<a name="引用"></a>

<details>
<summary><strong>引用本项目</strong></summary>

```bibtex
@misc{awesome-gaussian-skills,
  author = {jaccen},
  title = {Awesome Gaussian Skills: 3D Spatial Intelligence Open-Source Toolbox for 3D Gaussian Splatting Research},
  year = {2026},
  url = {https://github.com/jaccen/Awesome-Gaussian-Skills}
}
```

</details>

<a name="生态与致谢"></a>
<a name="打赏--加入社群"></a>
<a name="许可证"></a>

<details>
<summary><strong>社群、致谢与许可</strong></summary>

[加入 3DGS 交流群](assets/group-qrcode.jpg) · [赞助项目](assets/sponsor-qrcode.jpg) · [Apache 2.0](LICENSE)

感谢收录论文的作者，以及 [Gaussian Splatting](https://github.com/graphdeco-inria/gaussian-splatting)、[gsplat](https://github.com/nerfstudio-project/gsplat)、[Awesome 3D Gaussian Splatting](https://github.com/MrNeRF/awesome-3D-gaussian-splatting) 和 [3D Gaussian Splatting Papers](https://github.com/Awesome3DGS/3D-Gaussian-Splatting-Papers) 的维护者。

智能体评测可参阅姊妹项目的 [GUI 智能体基准指南](https://github.com/jaccen/Awesome-Agent-Engineering/blob/main/docs/gui-agent-benchmarks.md)。

</details>
