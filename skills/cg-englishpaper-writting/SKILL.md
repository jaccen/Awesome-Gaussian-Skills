---
name: cg-englishpaper-writting
description: "cg_englishpaper_writting. Draft, revise or critique English computer science papers in graphics, AI, machine learning, vision, algorithms and systems. Covers SIGGRAPH, ACM TOG, AAAI, IJCAI, JMLR, OSDI, CVPR and ICCV. Use for research positioning, abstracts, introductions, proofs, methods, experiments, figures and conclusions. 支持中文材料写成英文计算机顶会或期刊稿、逐段改写和论证校准。"
---

# English computer science writing

Start with a decision the reader needs to make. Identify the comparison, observation, proof or missing measurement that could change that decision. Write the requested manuscript text in English. Explain editorial decisions in the user's language unless asked otherwise.

## Set the scope

Read the requested passage, its supporting records and any venue instructions. Respect the requested section, length and degree of intervention. For a language-only edit, preserve scientific meaning and flag any questionable claim separately. In a substantive revision, explain changes to interpretation or scope. Mention dependent edits elsewhere without silently expanding the task.

Use the current official instructions for the article type, year and track when format matters. Treat examples as choices. If the target is simply “ACM”, identify the publication from the manuscript, supplied template or request. Keep drafting general prose if the outlet remains unclear. Distinguish SIGGRAPH conference proceedings from the ACM Transactions on Graphics journal track. An appearance in a program does not imply two publications. A journal extension may need an explicit comparison with its conference version.

## Reconstruct the argument before polishing

Reuse existing project identifiers. For each consequential claim keep a short working record.

| Claim and population | Closest prior result and exact source | Changed decision, assumptions and cost | Predicted observation and rival explanation | Record, status and exception | Result that would narrow or overturn the claim, next check |
|---|---|---|---|---|---|

- Distinguish measured outcomes, deductions, design choices and hypotheses. Check names, version and actual passage before attributing a finding. Silence about a setting leaves an open question. Do not infer failure from silence.
- Compare the nearest method under matched information and budget. Identify what it gets right first. A method needs a consequential design difference. A mechanism needs a discriminating prediction. A benchmark needs an overlooked phenomenon and a test of whether its metric reveals it. A theorem needs assumptions, proof and boundary cases. Separate mixed contributions.
- Look for the result least favorable to the opening claim. Narrow only the clause it contradicts. Preserve strong statements that the evidence supports. Keep estimates, uncertainty, scope and units intact across translation.
- With plans alone, give a working question, closest alternative, falsifiable hypothesis and smallest informative test. In a draft use explicit gaps such as [verify held-out split against run manifest]. For final prose, omit unverified claims or state the limitation. Never invent numbers, citations or novelty.

## Choose the relevant material

- For positioning, a new section or a change of venue, use [Cross-venue writing decisions](references/cross-venue.md). First identify what must be established. A geometry paper can hinge on a proof, a perceptual judgment or an operational cost. Select the model paragraph by this distinction. When no venue is specified, start with the cross-venue selection in the index (core = yes) and avoid a vision-only default.
- For specific examples, consult [AI, planning and evaluation](references/ai.md), [SIGGRAPH conference papers](references/siggraph.md), [ACM TOG journal articles](references/tog.md), [JMLR and OSDI](references/theory-systems.md) or [CVPR and ICCV](references/study.md). Use only the closest relevant examples. For a different target journal, seek a current original article of the same type before making venue-specific recommendations.

- For a draft, an edit or translation, read [Writing the argument](references/prose.md). Decide where each paragraph changes the reader’s understanding. Replace interchangeable sentences with a specific observation or remove them.
- For equations, experiments, claims of efficiency, figures and tables, use [Design and reporting](references/evidence.md). Recompute directional changes from primary records, including denominators and units.
- Search [the indexed papers](references/papers.tsv) by ID, venue, task or operation. Read the corresponding original before making a technical attribution. Page locators refer to the studied PDF, which may be an author version. Check the published version before quoting a page or equation in a submitted manuscript. Set exemplars aside and draft from the user's records. Do not transfer distinctive language, numbers or conclusions into another project.

For a short list, run [the local search helper](scripts/find_papers.py) with Python 3 from the skill folder. Search by the research decision, for example `python scripts/find_papers.py latency`, `python scripts/find_papers.py --venue "ACM TOG" --all`, or `python scripts/find_papers.py E125`. It interleaves matching venues and defaults to the 100-paper selection. An exact ID or `--all` searches the full collection. An empty result is not a novelty finding.

## Deliver

For a paper, check the title, abstract, contribution statements and conclusion against the same results. For a local edit, return the requested text first and only material caveats. For critique, rank findings by consequence, with location, evidence, why it matters and the smallest repair. Separate missing evidence from evidence of failure. Respect requests for prose only by keeping necessary qualifiers in the prose.
