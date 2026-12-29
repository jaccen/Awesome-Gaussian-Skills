<a name="awesome-gaussian-skills"></a>
<div align="center">

<a href="https://jaccen.github.io/Awesome-Gaussian-Skills/?lang=en"><img src="assets/ags-banner.png" width="100%" alt="Awesome Gaussian Skills"></a>

**English** · [简体中文](README_CN.md)　/　[Website](https://jaccen.github.io/Awesome-Gaussian-Skills/?lang=en) · [Changelog](https://github.com/jaccen/Awesome-Gaussian-Skills/commits/main/) · [Apache 2.0](LICENSE)

**Find 3DGS papers, compare methods and plan your next experiment with AI skills.**

[**Explore 1,418 records**](https://jaccen.github.io/Awesome-Gaussian-Skills/methods.html?lang=en) in [26 categories](3dgs-methods-overview.md)　·　[**Browse 20 AI skills**](https://jaccen.github.io/Awesome-Gaussian-Skills/skills.html?lang=en)　·　[**Open 3D Studio**](https://jaccen.github.io/Awesome-Gaussian-Skills/studio.html?lang=en)

</div>

<a name="why-this-repo"></a>
<a name="live-demo"></a>

## Quick start

**Can a phone render a moving scene in real time?** Explore [Mobile-4DGS](https://jaccen.github.io/Awesome-Gaussian-Skills/methods.html?lang=en#m=Mobile-4DGS), an October 2026 preprint with an interactive demo.

1. **Try the scene.** Pause the [interactive illustration](https://jaccen.github.io/Awesome-Gaussian-Skills/studio.html?lang=en#showcase), drag to rotate the flame and scrub through time. It illustrates equations 19–22 with procedural particles. The [authors’ trained scene](https://xiaobiaodu.github.io/mobile-4dgs-project/render_steak/index.html) requires WebGL and access to Hugging Face.
2. **Check the benchmark.** On N3DV, the authors report **47 FPS** offscreen on an iPhone 14 (A15), **0.945 SSIM** and **3.8 MB** of storage. Browser performance varies by device. [Table IV](https://arxiv.org/html/2610.05289v2#S5.T4)
3. **Plan a test.** Give the paper to your agent and use the [deployment skill](https://jaccen.github.io/Awesome-Gaussian-Skills/skills.html?lang=en#3dgs-compression-deploy) with this prompt.

```text
Use Table IV of Mobile-4DGS (arXiv 2610.05289v2).
Compare SSIM, FPS and storage with OMG4 and Real-Time4DGS.
Design a phone test to measure offscreen rendering
and browser playback separately.
```

<a name="18-ai-powered-skills"></a>
<a name="visualization-samples"></a>
<a name="-featured-skill-cg-paper-writing--full-lifecycle-paper-writing-engine"></a>

## Use the skills

In **Claude Code**, run these commands one at a time to install the engineering package, including the deployment skill above. Research and domain skills have [separate packages](.claude-plugin/marketplace.json).

```text
/plugin marketplace add jaccen/Awesome-Gaussian-Skills
/plugin install gaussian-engineering@awesome-gaussian-skills
```

[Installation options](https://jaccen.github.io/Awesome-Gaussian-Skills/skills.html?lang=en#install) · [All skill files](skills/)

| Task | Start with |
| --- | --- |
| Read a paper or choose a baseline | [Paper reader](skills/3dgs-paper-reader/) · [Method comparison](skills/3dgs-method-compare/) |
| Test an idea | [Experiment planner](skills/3dgs-experiment-planner/) · [Research review](skills/research-expert-team/) |
| Diagnose artifacts or training failures | [Training debugger](skills/3dgs-training-debugger/) · [Code review](skills/3dgs-code-reviewer/) |
| Write up results | [Paper writing](skills/cg-paper-writing/) · [Chinese manuscripts](skills/cg-chinesepaper-writting/) · [English manuscripts](skills/cg-englishpaper-writting/) · [Bilingual handbook](https://jaccen.github.io/Awesome-Gaussian-Skills/reading-writing.html) · [Chart examples](Test/) |

<details>
<summary><strong>Engineering, 3D assets and agents</strong></summary>

- **Deployment** · [Compression](skills/3dgs-compression-deploy/) · [Engineering guide](skills/3dgs-engineering-guide/) · [Visualization](skills/3dgs-visualizer/)
- **3D assets** · [CAD and mesh conversion](skills/cad-mesh-3dgs/) · [NeRF migration](skills/nerf-to-3dgs-migrator/) · [Articulated objects](skills/3dgs-articulated-reasoner/)
- **Agents** · [Spatial reasoning](skills/3dgs-spatial-agent/) · [MCP rendering](skills/3dgs-mcp-renderer/) · [Scene graphs](skills/ontology/) · [Multi-agent workflows](skills/super-agent/)
- **Documentation** · [Patent and software IP drafts](skills/patent-software-ip/)

For manual installation, copy a complete skill directory, including its reference files, into your agent's skills folder. Keep the repository available for workflows that read the catalog.

</details>

<a name="-online-book-spatial--embodied-intelligence"></a>

## Read and explore

[**Spatial & Embodied Intelligence**](https://jaccen.github.io/Awesome-Gaussian-Skills/spatial-embodied-intelligence.html) is a 13-chapter book in Chinese. Start with [Gaussian rendering](https://jaccen.github.io/Awesome-Gaussian-Skills/spatial-embodied-intelligence.html#ch2), [robot spatial memory](https://jaccen.github.io/Awesome-Gaussian-Skills/spatial-embodied-intelligence.html#ch7) or [capture and delivery](https://jaccen.github.io/Awesome-Gaussian-Skills/spatial-embodied-intelligence.html#ch12).

[**Online Studio**](https://jaccen.github.io/Awesome-Gaussian-Skills/studio.html?lang=en) lets you preview sample scenes and explore [text](https://jaccen.github.io/Awesome-Gaussian-Skills/studio.html?lang=en#text2word) or [image](https://jaccen.github.io/Awesome-Gaussian-Skills/studio.html?lang=en#img2gs) inputs. Generating new assets requires a third-party provider and may incur fees.

<a name="research-innovation-highlights"></a>

<details>
<summary><strong>Ten research questions for a reading group</strong></summary>

These ideas come from earlier catalog reviews. Check prior work and test each hypothesis before claiming novelty or gains.

| Topic | Question |
| --- | --- |
| Articulated objects | Can part-aware opacity reduce color bleeding at moving joints? |
| Manipulation | Can rigidity and support constraints reduce physically inconsistent 3D flow? |
| Driving | Can a shared model predict occupancy and render views by converting between occupancy grids and Gaussians? |
| Spatial reasoning | Can a constraint solver catch geometric errors in a vision-language model's answer? |
| Spatial memory | Which scene graph details can a robot discard without hurting recall? |
| Contact dynamics | Can a differentiable contact solver recover friction from object motion? |
| Tactile sensing | When do projected contact maps improve visual estimates of geometry? |
| Navigation | Can panoramic views and a spatial graph help an agent plan around unseen obstacles? |
| Synthetic supervision | Can rendered Three.js scenes provide reliable spatial labels for training? |
| Cross-modal transfer | Can hyperbolic distillation preserve hierarchical structure from images in point clouds? |

</details>

<a name="research-retrieval-tools--科研检索工具"></a>
<a name="architecture"></a>
<a name="splatverse-studio-short-video-creation"></a>

## Integrations

| Environment | What to use |
| --- | --- |
| Local 3D rendering | [MCP server](mcp-server/README.md) and [client configs](.marketplace/mcp-servers/client-configs.md) for Claude Desktop, Cursor or Cline. [21 tools are enabled by default](mcp-server/src/tools.ts). The 13 experimental interfaces are stubs. |
| Local video production | [SplatVerse Studio setup](studio/README.md) covers scripts, storyboards and rendering. The [Windows launcher](scripts/start-all.ps1) can stop processes on ports 9842 and 10590 when port 5173 is free. |
| DeepSeek Harness | `dsh plugin --profile web add jaccen/Awesome-Gaussian-Skills` · [DSH configuration](cordis.patch.yml) |
| OpenClaw | From a local checkout, run `bash scripts/setup.sh openclaw` to copy all skills into `~/.openclaw/skills`. |

<details>
<summary><strong>Repository layout and research tools</strong></summary>

[Catalog](data/) · [Skill router](agent-router/) · [Skill contracts](skills/_contracts/) · [Benchmarks](bench/) · [Command-line tools](scripts/) · [Website source](docs/)

The [research tool manifest](integrations/research-tools/tools.lock.json) lists the upstream repositories and pinned revisions for scholar-mcp, scihub-cli and research-fetch-skill.

The [archived guide](https://github.com/jaccen/Awesome-Gaussian-Skills/blob/a6cbafd737575c433e542a0cd53ba0fbbc9c78fe/README.md) includes the extended writing workflow, past roadmap and more examples. Use this README for current setup instructions and counts.

</details>

<a name="knowledge-base-1356-methods-26-categories"></a>
<a name="knowledge-base-1357-methods-26-categories"></a>
<a name="whats-new-nov-2026"></a>

<!-- research-reliability:start -->
## Evidence and reliable use

The [29 December 2026 catalog](data/catalog-stats.json) includes **1,311** records with distinct, metadata-checked arXiv IDs and **107** still awaiting primary sources. Verify publication status in the proceedings and check methods and results against the paper.

[Browse recent papers](https://jaccen.github.io/Awesome-Gaussian-Skills/methods.html?lang=en&sort=newest) · The December 29 update adds 61 records from arXiv, including [SemChartGS](https://arxiv.org/abs/2612.44729v1) for textured mesh extraction and [MoDo](https://arxiv.org/abs/2612.40339v1) for vehicle motion evaluation. Descriptions summarize author abstracts. The keyword search also covers datasets and downstream uses and may miss relevant work.

[Source JSON](data/methods.json) · [CSV](3dgs-methods-overview.csv) · [Reading notes](data/paper-evidence/) · [Evidence coverage](data/evidence-audit.json) · [Data IP certificate](assets/data-ip-certificate.png)

<details>
<summary><strong>Rebuild and validate the catalog</strong></summary>

Edit `data/methods.json`, then regenerate the CSV, method explorer and indexes from the repository root.

```sh
python -m pip install -r requirements-dev.txt
python scripts/catalog_export.py
python scripts/validate_repository.py
```

Offline validation checks titles, source links, review dates and consistency across the published catalog files. When a local arXiv cache is available, it also compares the checked titles with that cache.

For MCP changes, install workspace dependencies with `npm install` and run `npm run test:build --workspace=mcp-server`.

</details>
<!-- research-reliability:end -->

<a name="roadmap"></a>
<a name="star-history"></a>

## Contributing

Share a [filtered search](https://jaccen.github.io/Awesome-Gaussian-Skills/methods.html?lang=en&q=Mobile-4DGS) with your reading group, or star the repository to find it again. If a record needs a correction, [open an issue](https://github.com/jaccen/Awesome-Gaussian-Skills/issues/new) with the paper link and the field to change.

[Contribution guide](CONTRIBUTING.md) · [Contributors](https://github.com/jaccen/Awesome-Gaussian-Skills/graphs/contributors) · [MCP roadmap](docs/mcp-integration-roadmap.md) · [Star history](https://star-history.com/#jaccen/Awesome-Gaussian-Skills&Date)

<a name="citation"></a>

<details>
<summary><strong>Cite this project</strong></summary>

```bibtex
@misc{awesome-gaussian-skills,
  author = {jaccen},
  title = {Awesome Gaussian Skills: 3D Spatial Intelligence Open-Source Toolbox for 3D Gaussian Splatting Research},
  year = {2026},
  url = {https://github.com/jaccen/Awesome-Gaussian-Skills}
}
```

</details>

<a name="ecosystem--acknowledgments"></a>
<a name="sponsor--community"></a>
<a name="license"></a>

<details>
<summary><strong>Community, acknowledgments and license</strong></summary>

[Join the 3DGS group](assets/group-qrcode.jpg) · [Sponsor the project](assets/sponsor-qrcode.jpg) · [Apache 2.0](LICENSE)

Thanks to the authors in the catalog and the maintainers of [Gaussian Splatting](https://github.com/graphdeco-inria/gaussian-splatting), [gsplat](https://github.com/nerfstudio-project/gsplat), [Awesome 3D Gaussian Splatting](https://github.com/MrNeRF/awesome-3D-gaussian-splatting) and [3D Gaussian Splatting Papers](https://github.com/Awesome3DGS/3D-Gaussian-Splatting-Papers).

For agent evaluation, see the companion [GUI agent benchmark guide](https://github.com/jaccen/Awesome-Agent-Engineering/blob/main/docs/gui-agent-benchmarks.md).

</details>
