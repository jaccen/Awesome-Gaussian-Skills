# Design and reporting

## Turn the main claim into a comparison

Ablations answer conditional questions. State exactly which inputs, compute and parameters were held fixed, what replaced the removed component, whether the model was retrained, and how the variant was selected. Report costs at the operating point where the quality was measured. A failed variant is informative when its failure mode and denominator remain visible.

| Intended claim | First check on existing records | Smallest distinguishing test | What to retain if it fails |
|---|---|---|---|
| A new split rule captures fine detail | Final point count, residuals near edges, camera coverage | Match capacity and compare against random reassignment and gradient ranking with independently defined edge bands | A system-level result at the reported capacity |
| A filter eliminates redundant work | Selected and evaluated counts, test time and total frame time | Replay identical paths with instrumentation, separating filter and rasterizer time | Workload reduction alone if latency is unchanged |
| A prior improves shape | Check depth convention, extraction, alignment and masks | Compare geometry with matched supervision and extraction settings | View quality alone if only RGB is measured |
| A gain transfers | Check overlap, training source, pretraining, test-time tuning and reuse | Freeze choices and evaluate a genuinely held-out site, subject or time range | Within-domain performance |
| A score measures a missing capability | Identify a case where the existing score rewards a wrong output | Compare rankings against independent labels or controlled perturbations | An evaluation proposal if the new score fails to distinguish them |

Start with offline checks, then inference-only variants, then retraining if it changes the decision. Give additional run count, reusable checkpoints, equipment and stop conditions when proposing more work. Mark exploratory splits and later confirmation separately. A leave-one-out effect need not be positive. For a claim of synergy, estimate a matched interaction on a specified additive scale, y(AB) − y(A) − y(B) + y(base), including variation. If the four configurations change capacity, attribution remains unresolved.

## Derive a decision, then write the equation

Define the task, coordinate frame, inputs, available supervision, inference-time information, outputs and objective. State the constraint that makes a simpler alternative inadequate. Define each symbol where introduced. After the equation, follow a boundary input through it. State which decision changes, what remains fixed, and what the rule costs. Separate an identity, a theorem, a modeling assumption and an empirical threshold.

For the synthetic renderer in the writing guide, assuming depth increases away from the camera, one possible implementation is

    keep(i,t) = 1[zᵢ − dₜ ≤ τ].

Here zᵢ is candidate depth, dₜ is the reference depth for tile t, and τ uses the same units. A point at the threshold survives. With a reversed convention the inequality must be reconsidered. The reference is shared across rays, so the rule cannot establish raywise occlusion. If there are M candidate–tile pairs and K survive, the test makes M comparisons and passes K pairs onward. Reference construction, memory traffic and thread divergence still matter for time. Derive the break-even condition from measured stages before claiming acceleration.

For Gaussian rendering, identify the projection approximation, ordering, opacity and compositing assumptions, gradient flow and density control relevant to the claim. For dynamics, separate interpolation, forecasting and viewpoint changes. For SLAM, give trajectory alignment, tracking failures and relocalization rules. For CAD, distinguish image resemblance from topology, valid operations and editability. For compression, count codebooks, side data and any per-scene decoder. In systems work, give the workload distribution, software version, correctness checks and failure policy.

## Measurement and uncertainty

Recover metric names from the evaluation code, log header or table caption. A decibel value alone does not identify PSNR. If the metric name is missing, flag it for verification. When only final prose is requested, keep supported comparisons and omit any uninterpretable metric. Never pair the peak speed of one configuration with the quality of another.

1. Define the independent unit and the quantity being estimated. Match scene or subject IDs before taking differences. Explain whether weighting is by scene, view, pixel or duration. State exclusions, missing pairs and failures. Random seeds measure another source of variation. A thousand correlated frames do not supply a thousand independent scenes.
2. Check the sign of every change. Report PSNR differences in dB. Averaging per-view PSNR differs from computing PSNR after pooling errors. For rates give the baseline, denominator and percentage points where appropriate. Recompute using unrounded data if available. A displayed tie may be a rounding effect.
3. With few units, show individual changes and their range. Give a justified interval or a paired analysis when supported by the design. For clustered data resample independent clusters, preserving pairing. Explain what an error band covers. A nonsignificant contrast alone does not establish equivalence. Define a tolerable loss before testing noninferiority.
4. Give hardware, input resolution, precision, batch, synchronization, warm-up, repeated measurements, inclusion of transfer and preprocessing, and peak memory definition. Distinguish throughput from latency and median from tail behavior. Separate component cost, training, adaptation and end-to-end inference.
5. Label published results, matched reruns and extra supervision. Group incompatible protocols instead of ranking them. Compare at equal cost or plot the quality–cost curve when settings differ. For people-based evaluations report participants, stimuli, assignment, blinding, repeated judgments, uncertainty and exclusions.

## A table and a diagnostic panel

*Illustrative data only. The same synthetic measurement record appears in the writing guide.*

**Table 2. Rendering cost and fidelity on three fixed paths at matched resolution.**

| Path | Baseline median (ms) ↓ | Filtered median (ms) ↓ | Δ time (ms) | Δ PSNR (dB) |
|---|---:|---:|---:|---:|
| A | 18 | 12 | −6 | −0.1 |
| B | 15 | 12 | −3 | 0.0 |
| C | 11 | 12 | +1 | −0.4 |

*Each row covers one warmed sequence on the same GPU. Deltas subtract the baseline from the filtered result. PSNR is averaged over views within each path. Negative time changes indicate faster rendering. Negative PSNR changes indicate lower fidelity.*

**Proposed diagnostic, pending measurements.** Select a typical and a high-loss frame by a disclosed rule. Show reference, unfiltered output, filtered output, rejection map and absolute errors at the same scale. Indicate the same crop in every panel. The rejection map locates skipped work. Visibility labels are needed to call a rejection erroneous.

In a method figure, mark inference inputs, supervision-only arrows and detached paths. Captions should name the condition, comparison, panel mapping and limit of interpretation. Give units, legend, direction, crop and normalization details where needed. Check final column width, grayscale, symbols, line styles, cross-references and consistent significant digits. If highlighting ranks, restrict it to comparable entries and explain ties. Check current venue rules for fonts, anonymous artifacts, supplemental material and page limits.
