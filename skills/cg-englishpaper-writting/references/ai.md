# AAAI and IJCAI · Linking the research question to the right test

E101–E120 come from the [AAAI 2026 proceedings](https://ojs.aaai.org/index.php/AAAI/issue/archive), restricted to the Technical Track. E121–E140 come from the [IJCAI 2026 proceedings](https://www.ijcai.org/proceedings/2026/), restricted to the Main Track. Selection prioritized inspectable examples across graphics, perception, benchmark design, search, allocation and scheduling. These 40 papers form a teaching sample, with no citation ranking. All 357 PDF pages were available. We checked the first author, title and length against each proceedings entry and read selected arguments, figures and tables. Page references below follow PDF order. The experiments were not reproduced.

## E101 · Keep the baseline fixed when changing the claim

[TrackGS, p. 7, Tables 3–5 and Fig. 6](https://ojs.aaai.org/index.php/AAAI/article/download/37851/41813#page=7) uses synthetic scenes because reference camera parameters are available there. The paper can therefore check an intermediate quantity such as field-of-view error in addition to image quality. Table 5 provides two comparisons. TrackGS improves PSNR over the fixed 60° variant in all four scenes. Against COLMAP-assisted 3DGS it leads in three, with the bedroom scene at 31.17 versus 31.73 dB. Preserve both the baseline and the exception. A single sentence claiming a win in every scene changes meaning as soon as the comparator changes.

## E112 · Identify the line of code that creates a proof obligation

In [LaGAT, p. 5, Theorem 1](https://ojs.aaai.org/index.php/AAAI/article/download/40192/44153#page=5), the authors isolate a constraint reset in Algorithm 2. The proof sketch tracks the set of agents that have switched to unguided search at a given node. The set can grow only finitely often. This observation addresses a specific risk of repeated resets and connects the new algorithm to the inherited completeness argument. The discussion on p. 7 reports weaker initial solutions on a large sparse map. A complete solver can still return a worse first solution under a time budget. Give those claims separate evidence and separate verbs.

## E119 · Test whether the evaluation still measures the intended task

[Option-only evaluation, pp. 5–7, Tables 1–4](https://ojs.aaai.org/index.php/AAAI/article/download/40262/44223#page=5) offers a useful diagnostic structure. Remove the question, vary option order and examine the relationship with contamination. Before interpreting performance on a cleaned benchmark, report how the filter itself was evaluated. Table 3 gives detection precision and recall. Table 4 excludes CEVAL because too few items remained. When using this design, state the retained number of items by domain and check whether filtering changed difficulty. A score decrease on a different item set alone cannot establish how much of the original score came from contamination.

## E125 · Split a speed claim at the pipeline boundary

[GGF-SLAM, p. 7, Table 4](https://www.ijcai.org/proceedings/2026/0130.pdf#page=7) lists two rates on separate rows. Against MonoGS, GGF-SLAM has the higher tracking rate (14.11 versus 1.33 FPS) and the lower rendering rate (425 versus 706 FPS). A reader choosing a tracker and a reader choosing a renderer could therefore reach different decisions. Keep the stage name next to the number, including in the abstract. Table 5 evaluates component changes on two sequences. Its results cannot establish end-to-end throughput. A deployment claim would need the actual execution schedule and a measurement that includes the stages on the critical path.

## E139 · State what the adversary controls before quoting a bound

[Robust scheduling, pp. 1, 3–4 and 6–7](https://www.ijcai.org/proceedings/2026/0687.pdf) fixes the jobs on surviving machines and varies control over failures. Under the strong model the adversary chooses which machines fail. Under the weak model it chooses only the number. For one failure, Theorems 1 and 3 pair a lower bound and an algorithm at approximately 1.387 under the strong model. Theorems 4 and 6 pair the corresponding results at approximately 1.281 under the weak model. The matching argument concerns one failure. A different guarantee applies to multiple failures. Carry that qualifier from the theorem into the abstract and conclusion.

## E140 · Pair a soundness statement with a coverage table

[Mission planning with contracts, pp. 4 and 7](https://www.ijcai.org/proceedings/2026/0689.pdf#page=7) contrasts an invalid plan with a solution before formalization. Theorem 1 specifies a guarantee conditional on the planner returning a plan. Table 1 reports how many instances were solved, then gives average times for those solved subsets. On the factory domain the two planners solved one and ten instances. Their mean times describe different subsets. Report coverage first, show the time-to-solution curve, and use the shared solved instances if a paired timing comparison is needed. Retain the cost of checking proof obligations when defining the timer.
