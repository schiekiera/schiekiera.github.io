---
layout: post
title: "A Computational Swinging Lexical Network"
date: 2026-10-15
description: "We implement the <b>Swinging Lexical Network</b> model of word production computationally, letting activation spread through a 30,000-word distributional semantic network. Across 392,156 picture-word interference trials from 86 English and German experiments, one semantic predictor holds in both languages: naming slows when a few co-activated words stand out as strong competitors, and speeds up when activation is spread thinly across many."
authors:
  - Louis Schiekiera
  - Rasha Abdel Rahman
  - Alissa Melinger
  - Vincent Gruber
  - Fritz Günther
tags: [psycholinguistics, language-production, spreading-activation, distributional-semantics]
thumbnail: /assets/img/blog/csln/cohort_concentration.png
thumbnail_anim: /assets/img/publication_preview/csln_anim.svg
publication_type: "Preprint (PsyArXiv)"
paper_url: "https://osf.io/preprints/psyarxiv/whu3d_v1"
data_url: "https://doi.org/10.17605/OSF.IO/G6S87"
giscus_comments: false
related_posts: false
---

## Motivation

In picture-word interference (PWI), speakers name a picture (a dog) while ignoring a distractor word (_RABBIT_). Related distractors usually slow naming down. The **Swinging Lexical Network (SLN)** model explains this through the _lexical cohort_ that target and distractor jointly activate (for dog-RABBIT, words like _cat_, _hamster_ or _pet_): priming within the cohort speeds naming up, competition within it slows naming down.

As a verbal theory, the SLN leaves one question open: **what counts as a competitor?** Any co-activated word, or only words whose activation stands out from the rest? Building the model computationally forced us to be explicit in our modelling choices.

## The model

We treat semantic memory as a network of 30,000 words (separately for English and German). Words are linked by the similarity of their fastText vectors: the more similar two words, the stronger the link. Activation starts at the target and the distractor and spreads along these links in steps. In each step, every word keeps a third of its activation and passes the rest on to the other words, in proportion to their similarity. To make this visible, the figures below use a toy lexicon of ten words. The model does the same over all 30,000.

Formally, this spreading is a Markov chain. A transition matrix has one row per word, and each row says how that word's activation divides over the other words in one step. One step from the target and one from the distractor are simply their two rows. Averaging the two rows over all other words gives the **cohort** p₁: the words that target and distractor activate together. Its entropy H₁ is the **cohort concentration**. It is low when a few words absorb most of the activation and high when the activation is spread evenly.

<div class="figure-container">
  <iframe class="anim-figure" src="/assets/html/blog/csln/cohort_concentration_loop.html" style="--ar: 1040 / 580" loading="lazy" title="Animated figure: cohort concentration for DOG with RABBIT and with MATERIAL in a ten-word toy lexicon"></iframe>
</div>

If spreading continues, activation travels further through the network until it settles in an **end state** π. The end state is the same for every word pair, because it only reflects how well connected each word is. **The swing**, KL(p₁ ‖ π), measures how far the cohort still is from that end state: how much the activation pattern still changes after the first step. The switch in the top left of the figure swaps _RABBIT_ for _MATERIAL_: that cohort is spread out from the first step, so its swing is small.

<div class="figure-container">
  <iframe class="anim-figure" src="/assets/html/blog/csln/spreading_loop.html" style="--ar: 1040 / 654" loading="lazy" title="Animated figure: activation spreading from DOG and RABBIT (or MATERIAL) through a ten-word toy network, step by step"></iframe>
</div>

Here are the terms again, with the labels the figures use:

| In the text              | In the figures     | What it is                                                              |
| ------------------------ | ------------------ | ----------------------------------------------------------------------- |
| target, distractor       | t, d (DOG, RABBIT) | the picture name and the distractor word                                |
| the cohort               | p₁                 | where the activation of both words lands after one step                 |
| cohort concentration | H₁, entropy        | how unevenly that activation is spread: low means a few words stand out |
| end state                | π, k → ∞           | where activation settles after many steps, the same for every pair      |
| the swing            | KL(p₁ ‖ π)         | how far the cohort still is from that end state                         |

We tested these measures in a chain of six mixed-effects models, each adding one semantic construct (cosine similarity, neighborhood density, directional activation, cohort concentration, swing), on the [harmonized PWI dataset](/blog/2026/pwi-dataset/): 392,156 trials from 86 experiments.

## Results

**Cohort concentration was the only semantic predictor with a reliable effect in both languages.** Naming was _slower_ when the cohort was concentrated and _faster_ when activation was diffuse. 

This decides the open question in favor of an **effective-competitor** reading. Total activation is fixed, so a flat distribution means that no word stands out: it marks the absence of competition, not a maximal cohort. Competitors are the words whose activation rises above that background.

<div class="figure-container">
  <iframe class="anim-figure" src="/assets/html/blog/csln/competitors_loop.html" style="--ar: 1040 / 676" loading="lazy" title="Animated figure: effective- and nominal-competitor readings of cohort entropy"></iframe>
</div>

We observed the following patterns for the remaining predictors:

- **Cosine similarity** had no stable population effect once cohort concentration entered the model.
- **Neighborhood density** of the target or distractor alone had no stable effect either: in PWI, what matters seems to be the cohort of the pair, not each word separately.
- **The swing** improved fit, but could not be separated from cohort concentration (within-experiment r = −0.84 in English, −0.97 in German). Spreading converges on the same network-wide state for every word pair, so later steps mostly re-express the first-step cohort.

## Takeaway

In the SLN, semantic interference depends on how co-activation is _distributed_ across the cohort. We argue that a competitor is a word that stands out, not every word that receives some activation. The interactive visualization below runs the full 30,000-word model on real word pairs, so you can step through the spreading dynamics yourself ([full screen](/csln_visualization/)). All code, fitted models and derived data are on [OSF](https://doi.org/10.17605/OSF.IO/G6S87).

<div class="figure-container">
  <iframe class="app-embed" src="/csln_visualization/" loading="lazy" title="Interactive visualization: spreading activation for target-distractor pairs"></iframe>
</div>

## Citation

```bibtex
@misc{schiekiera2026csln,
  title        = {A Computational Swinging Lexical Network: Cohort Concentration
                  Predicts Semantic Interference in a Large-Scale
                  Picture--Word Interference Dataset},
  author       = {Schiekiera, Louis and Abdel Rahman, Rasha and Melinger, Alissa
                  and Gruber, Vincent and G{\"u}nther, Fritz},
  year         = {2026},
  howpublished = {Preprint, PsyArXiv},
  doi          = {10.31234/osf.io/whu3d_v1},
  url          = {https://osf.io/preprints/psyarxiv/whu3d_v1}
}
```
