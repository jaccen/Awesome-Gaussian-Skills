# Writing the argument in English

## Start from the reader's unresolved question

Try hiding the method name. If a sentence would describe almost any competing paper, identify the missing decision or delete it. If an adjective carries the result, ask what was measured. If an unexplained acronym carries the mechanism, replace its first occurrence with an operation and its operand. Retain established technical terms. Do not chase a detector score or insert artificial variation.

**Choose the order to fit the evidence.** A controlled failure can open a method paper. A counterexample to a metric can open an evaluation paper. A capacity limit can open a system paper. A theorem can start from the smallest configuration that violates a familiar assumption. If the application already fixes the constraint, begin with that constraint. “Recent advances” earns space only when a specific advance changed what can now be attempted.

Shape each paragraph around one inference. Connect known information to new information by reusing the relevant noun. Use *we* for author choices, an operator for a computation, and a named comparison for an observation. Use *because* for an established dependency. If two explanations survive, report the observation first and distinguish the hypotheses in a separate sentence. Read the last sentence next to the opening question. If it does no work beyond praising the method, cut it.

## Worked miniature manuscript

All names, records, numbers and table references below are synthetic. They are for editing practice only. A fixed-view renderer has a binary visibility filter at inference. A candidate is dropped when its projected depth exceeds the stored tile depth by more than a tolerance. The baseline evaluates all candidates. One warmed sequence per scene, same GPU and resolution. The three paired median render times in milliseconds are 18→12, 15→12 and 11→12. Mean per-view PSNR changes within each scene are −0.1, 0.0 and −0.4 dB. No independent repetitions or direct visibility labels. No prior-art dossier.

### Title and opening

*Tile-Depth Filtering for Gaussian Rendering Under a Fixed Camera Path*

> A Gaussian behind an opaque surface can still enter a tile’s candidate list. Evaluating it incurs work even when it contributes little to the image. A depth test can skip that work, but a single depth value may also hide visible samples near a silhouette. We ask when the time saved by filtering exceeds the cost of the test and how much image quality changes.

The first two sentences make a concrete cost legible. The third predicts a possible loss. The draft cannot call the approach novel without checking the closest filtering rule. A motivation panel would show two candidates in one tile and the reference silhouette, with a diagnostic for rejected visible samples if one exists.

### Related work and contribution

Find the nearest method with the same inference inputs. Establish whether it removes work during training, before rasterization or during compositing. Cite the precise operation and assumptions. If it already uses a tile depth, compare how that depth is built, which candidates it covers and which errors the alternative tolerates. If the decision rules match, withdraw the architectural novelty claim. A controlled evaluation may still make a separate contribution.

> We evaluate an inference-time depth test on three fixed camera paths and report both median rendering time and the corresponding change in image quality.

This modest sentence is defensible on the given record. A generic “extensive experiments” bullet would obscure the scope. Only add a design contribution when the prior-art comparison supports it.

### Method

> The renderer associates each tile with a reference depth. For a candidate at projected depth z and a tile with depth d, it discards the candidate if z − d exceeds the tolerance τ. Candidates at the threshold remain eligible for compositing. The test uses one depth for the entire tile, so two rays within the tile can receive the same decision even when they encounter different surfaces.

Before submission, recover the depth convention, units, reference construction, update frequency, invalid-depth rule and tolerance choice. The last sentence gives a limitation implied by the rule. The records contain no measurement of how often the condition occurs.

### Results and interpretation

> Filtering reduced median rendering time from 18 to 12 ms on path A and from 15 to 12 ms on path B. On path C it added 1 ms and produced the largest PSNR loss, 0.4 dB (Table 2). Across the three paths, the equally weighted mean of the paired changes in median time was −2 ms.

> Fewer occluded candidates on path C could leave too little work to skip. Alternatively, the filter itself could be more expensive on that path. Logging the candidate counts before and after filtering, together with the duration of the test, would distinguish these explanations.

The average describes three path medians. It cannot be restated as a pooled frame median, a mean speedup or the effect on application latency. No count of rejected candidates is in the record. The proposed instrumentation belongs to future validation.

### Abstract and conclusion

> We study whether a tile-level depth test reduces Gaussian rendering time along fixed camera paths. Before compositing, the renderer rejects candidates that lie beyond the tile depth by more than a tolerance. At matched resolution on one GPU, filtering saved 6 and 3 ms in median rendering time on two paths and cost 1 ms on the third. PSNR fell by up to 0.4 dB. These measurements indicate a path-dependent tradeoff between rendering cost and image fidelity.

> The filter reduced rendering time on two of three paths. Its largest quality penalty occurred on the path that also ran slower. Identifying workloads that benefit from filtering will require measuring how much work each test removes.

These versions use different levels of detail while preserving the exception. Avoid inferring real-time performance from a component timer.

## Editing moves that change meaning

| Weak wording | Repair from the record | What to check |
|---|---|---|
| “A novel module effectively leverages spatial information.” | “The decoder samples the projected neighborhood before predicting depth.” | Is the neighborhood sampled at training, inference or both? |
| “As shown in the table, our method is superior.” | Lead with the largest relevant reversal or the constrained comparison. Put the table reference beside that result. | Which methods share resolution, compute and supervision? |
| “This proves the benefit of our strategy.” | “Removing the loss increased pose error on the held-out split.” | Could changing the optimizer or point budget explain the contrast? |
| “Performance improved by 2%.” | If accuracy moves from 80% to 82%, write “2 percentage points” or “2.5% relative to 80%.” | Preserve the denominator and the original precision. |
| “The model can generalize.” | Name the held-out axis, such as subjects, cameras, locations or time. | Was hyperparameter selection also independent of that split? |

These are separate practice examples. Replace them with actual operations. Preserve the author's cadence when a sentence is already precise. Do not use synonym substitution for fixed technical terms.

## Moving from Chinese notes to English prose

Identify the actor before translating a subjectless clause. Translate “通过引入” by giving the relevant component a verb. Resolve “进一步” into the actual change, which might be an additional iteration, a second control or a separate dataset. If “分别” binds long lists, use paired clauses or a table. Translate “显著” as a test result only when the test and design support it. Preserve absent measurements as absent.

For a thesis, journal extension or survey, reshape this order. A survey explains selection and conflicting evidence on common axes. A systems extension specifies the additional workload or constraint and separates reused results. In a proof-driven paper, put the key assumptions before the guarantee and a boundary example close to the proof. Under a tight page limit, compress familiar background and retain the assumption on which the result depends.
