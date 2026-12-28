# Writing across graphics, AI, vision, machine learning and systems

Use the task and the kind of evidence to select examples. The first question is what a skeptical reader needs to decide. The target venue sets presentation constraints. It cannot supply missing evidence.

## Which papers to open

The [index](papers.tsv) contains 200 English full texts studied through targeted reading. The 100 rows marked **core = yes** form the default reading set. Its purpose is coverage of different argument types. Counts reflect editorial selection and text availability. Neither frequency nor inclusion establishes a venue requirement, citation ranking or probability of acceptance.

| Publication | Full set | Core | Question worth borrowing | Starting points |
|---|---:|---:|---|---|
| AAAI | 20 | 13 | How does an algorithmic guarantee differ from an observed advantage? | E101, E112, E116, E119 |
| IJCAI | 20 | 12 | What does the decision maker know, and which instances enter each measurement? | E125, E132, E139, E140 |
| SIGGRAPH Conference Papers | 20 | 15 | Can the reader predict a specific artifact before seeing the remedy? | E141, E142, E152, E160 |
| ACM Transactions on Graphics | 20 | 15 | Which simplification, numerical error or budget could overturn the comparison? | E161, E163, E165, E168 |
| Journal of Machine Learning Research | 10 | 10 | Which condition changes the strength of a theorem, and what exactly is measured? | E182, E183, E189, E190 |
| USENIX OSDI | 10 | 10 | On which workloads does a bottleneck matter to the user? | E191, E194, E198, E200 |
| CVPR | 78 | 15 | Which task, visual region and configuration do the scores cover? | E001, E005, E089, E092 |
| ICCV | 22 | 10 | What fails when we change a trajectory, comparison budget or denominator? | E056, E070, E072, E076 |

For an explicit publication target, search that publication and the closest technical counterexample, even if the latter appears elsewhere. If no sector matches, look up a primary example from the actual outlet before giving format advice. For a new manuscript, use the reference papers to choose a useful comparison or figure. Draft independently from the project's evidence.

## Choose an argument by its point of failure

### A visible artifact

Read [SIGGRAPH](siggraph.md) E141 beside [ICCV](cases.md) E072. Construct the simplest input that exhibits the symptom. Explain what a correct result would look like and why the existing rule produces a different outcome. Use the same diagnostic on an actual scene, with common exposure, scale and sampling convention. If a method looks better at equal samples but costs more per sample, present an equal-time comparison before turning the observation into an efficiency claim.

### A representation or numerical method

Read [TOG](tog.md) E163, E165 and E168. State the quantity preserved in exact arithmetic and the approximations introduced by implementation. Separate discretization, input validity, floating-point error and performance. A lower average error can hide the case that selects the wrong representation for a user. Choose a budget that corresponds to that user's constraint. A fixed number of triangles, field queries and seconds gives three distinct comparisons.

### An algorithm or proof

Read [AAAI and IJCAI](ai.md) E112, E139 and E140 beside [JMLR](theory-systems.md) E182. Give the smallest instance on which a previously valid argument breaks. State what choices are allowed, what is fixed, which event is guaranteed and for which inputs. Identify the operation that requires a new invariant. For an upper or lower bound, specify the parameter range and quantify over the same class as the comparator. If the proof concerns returned solutions, disclose the unsolved cases separately. Never upgrade soundness to completeness, a lower bound to equality, or an asymptotic property to a finite-budget score.

### An evaluation protocol

Read E119 and E142. Start from a plausible way to obtain a high score without the intended ability. Design a control in which the ability is unavailable. Report how the control and any filtering change denominators and difficulty. For human judgments, separate the unit of selection, unit of response and unit of analysis. Explicitly state whether judgments validate the proxy, the generated outputs or downstream utility. Each supports a different sentence in the abstract.

### A running system

Read [OSDI](theory-systems.md) E191, E194 and E198 together with E125. Name the critical path, resource contention, cost boundary and load distribution. Separate cold start, steady state, throughput and tail latency. For asynchronous pipelines, stage times can overlap. Explain the schedule and time the actual output stream. Track failures and timeouts together with completed requests. Replays, emulation and live deployment have different scopes. If the extra work occurs once, state how many uses amortize it.

## One record, three defensible paragraphs

**Synthetic exercise.** On a fixed replay of 1,000 frames, the original implementation misses 52 display deadlines and a candidate filter misses 31. Both have median frame time 12 ms. Threshold 16.7 ms. Eighteen of the 31 remaining misses occur during camera turns. The distribution of turns, quality, cause of stalls, independent runs and comparison against the closest publication are unavailable. No part of this example is evidence about a paper in the index.

**Results for a systems reader**

> At a 16.7 ms frame budget, the filter reduced missed deadlines from 52 to 31 on a replay of 1,000 frames. Median frame time remained at 12 ms. The improvement on this trace therefore appears in deadline compliance even though the median is unchanged.

**Discussion for a graphics reader**

> Eighteen of the 31 remaining misses occurred during camera turns. To determine whether the renderer also loses visual detail during these turns, we would compare the same frames against an unfiltered reference and inspect differences along disoccluded boundaries.

**Evaluation paragraph for a learning or measurement reader**

> The fraction of missed deadlines fell from 5.2% to 3.1% on one replay. Estimating a turn-specific failure rate requires the total number of frames containing turns. The present counts do not establish whether a turn increases the risk of a miss.

The three passages answer different questions using one record. There is no general efficiency guarantee, identified cause, proof of visual preservation or independent replication here. For a theorem, define the filter mathematically and establish a new claim under stated conditions before drafting a proof.

## Publication and version checks

ACM is the publisher for multiple outlets. The [SIGGRAPH technical papers program](https://s2026.siggraph.org/program/technical-papers/) explicitly distinguishes the conference proceedings from the ACM TOG journal track. Count a TOG article presented at a conference once. Use the journal volume, article record and DOI for the citation. If a publication has a genuinely extended version, record what changed and avoid treating repeated experiments as independent evidence.

The 2026 additions cover [AAAI](https://ojs.aaai.org/index.php/AAAI/issue/archive), [IJCAI](https://www.ijcai.org/proceedings/2026/), SIGGRAPH Conference Papers, ACM TOG volume 45, [JMLR volume 27](https://www.jmlr.org/papers/v27/) and [OSDI](https://www.usenix.org/conference/osdi26/technical-sessions). The earlier [vision set](study.md) spans 2025 and 2026. For current CCF scope check the [official directory](https://www.ccf.org.cn/Academic_Evaluation/By_category/), including its treatment of full papers and companion events. The collection does not resolve institutional evaluation rules.

In the index, **url** identifies the published work. **program** points to the oral program for E001–E100 and the PDF studied for E101–E200. The 40 ACM papers were matched to publisher-registered DOI metadata and read in publicly hosted versions, including ten arXiv copies. The other 60 additions use publisher or conference PDFs. Use the archived PDF for its locator and verify any discrepancy against the version of record. The archive records SHA-256 hashes. A match identifies a file, not the correctness of a paper.
