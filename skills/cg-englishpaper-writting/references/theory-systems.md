# Writing theoretical and systems papers

Read these examples by argument type. Each numbered reference points to the [paper index](papers.tsv). Page numbers refer to the archived PDF. The interpretations and proposed follow-ups are editorial analysis.

## A guarantee has a domain

### E182 · What changes a bound into an equality?

The [GNN paper](https://www.jmlr.org/papers/v27/25-0890.html) uses the abstract to put a measurable rate behind the question of whether representations become indistinguishable. Theorems 4 and 5 on pp. 6–7 treat two dynamics separately. In Theorem 5, assumptions 1, 2, 3 and 5 and the qualifications on randomness and initial conditions travel with the lower bound. Diagonalizability of the propagation matrix over the complex numbers permits an equality. Preserve that transition in the prose. An empirical accuracy plot on pp. 33–34 checks a downstream consequence. It cannot turn a rate result into a universal accuracy guarantee.

*Editing move.* Circle the quantifier and underline the condition that permits the strongest verb. Write the weaker statement first if the stronger condition is unavailable in the application.

### E183 and E190 · Give the reader a way to see the mathematical defect

[SVarM](https://www.jmlr.org/papers/v27/25-1908.html) defines the shape representation before showing a pair of groups that resist separation (Figs. 1–2, pp. 3 and 9). The absence of cross-group containment still permits the counterexample. The example limits a proposed sufficiency claim. It says little about failure rates on typical meshes.

[Nested Subspace Learning](https://www.jmlr.org/papers/v27/25-0807.html) makes a different move. Its abstract identifies a choice users already make when they vary the target dimension. Figure 1 on p. 4 shows that solving independently at dimensions one and two can yield incompatible projections. Figure 2 on p. 13 then explains the construction. An analogous graphics figure could compare a coarse level computed independently with the projection of a fine level. Mark the inconsistency before showing the proposed fix.

### E189 · Approximation, feasibility and cost need separate answers

[HardNet](https://www.jmlr.org/papers/v27/25-2409.html) opens with a tension between constraint enforcement and representational capacity. In Table 6 on p. 35, the soft baseline and HardNet-Aff both have reported mean squared error of 0.15. The displayed maximum violations are 0.99 and 0.00 and test times are 0.16 and 0.93 ms, respectively. The table distinguishes evaluation over 401 points from variability over five runs. Equal rounded errors alone do not establish equivalent accuracy. A sample maximum cannot certify a property over a continuum. Cite the construction or proof for that claim and the experiment for measured violations.

## A system has a workload

### E191 · Start the abstract from the measured bottleneck

The [OSDI study of training pipelines](https://www.usenix.org/conference/osdi26/presentation/chen-luofan) distinguishes remote evaluation, initialization and multimodal loading before matching design changes to them (abstract, p. 2). On the MM-L trace, Table 5 on p. 12 gives 5.05 s for average transformation time within 5.35 s average loading time. The ratio of those means is about 94%. The corresponding maxima describe extremes. A stage maximum need not coincide with the worst end-to-end event.

*Transfer.* For a renderer, record scene loading, preprocessing, device transfer and drawing separately. Only pair a component spike with a missed frame if the timestamps refer to the same frame. Distinguish a production trace, a replay and a simulated load.

### E194 · One distribution, different decisions

[Shaving the Peaks](https://www.usenix.org/conference/osdi26/presentation/lyu) describes the contention that can survive concurrent garbage collection. Table 2 on p. 5 holds the offered rate at 6,819 requests/s. Increasing marker threads from four to six changes the median from 4.8 to 4.2 ms while the P99 point estimate moves from 76.7 to 88.8 ms. The P99 intervals overlap. Those point estimates show why a median alone is insufficient. They do not settle whether the tail difference is reliable. Keep the two-thread out-of-memory condition visible. An estimate computed only for completed runs addresses a different question.

### E198 · Identify what must amortize

[GraCE](https://www.usenix.org/conference/osdi26/presentation/ghosh) moves from repeated kernel launches to obstacles to graph replay (p. 2). Figures 12–13 on p. 14 put execution gains and compilation overhead on distinct scales. One comparison uses an execution baseline without graphs while the compilation breakdown uses a graph-enabled baseline. For a break-even estimate, recover costs for the **same two configurations**. Under constant step times, an extra upfront cost C and a positive saving s per step break even after C/s steps. Count cache invalidations or recompilation if either occurs. If s is nonpositive and C is positive, longer runs cannot recover the extra cost under this model.
