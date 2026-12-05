# The Tie That Wasn't

### How Weighting and Sample Composition Flip Rankings of Supportive Replies

**Ruiqi Liu**<sup>1,2,3,†</sup>, **Caoyi Shen**<sup>2,†</sup>, **Yijing Chen**<sup>2</sup>, **Yanlan Kang**<sup>1,&#42;</sup>, and **Tianchen Yang**<sup>3,‡</sup>

<sup>1</sup> Institute for Medical Philosophy and Future Artificial Intelligence  
<sup>2</sup> Fudan University  
<sup>3</sup> Shanghai Jiao Tong University

<sup>†</sup> Equal contribution · <sup>&#42;</sup> Corresponding author · <sup>‡</sup> Lead corresponding author

[Project website](https://rachael1216.github.io/fragile-ties/) · [Data and figures](DATA.md) · [Early tables (PDF)](docs/tables/palette288/archived-tables.pdf)

## Research question

When two prompting approaches receive nearly the same score for supportive replies, do they produce the same kinds of support? Acknowledging how a user feels and offering to talk again later serve different purposes. A single score lets one compensate for the other. The ranking also depends on the mix of conversations used in the comparison.

## Study and findings

We audit 240 assistant replies from 219 simulated English and Chinese dialogues. We compare three prompting approaches at a common mix of languages and simulated user styles and examine how the ranking changes across scoring weights.

![Component rates for three prompt groups and a waterfall showing the equal-weight reversal after standardization.](docs/assets/equal-weight.webp)

- At the common composition, Scenario validates feelings **7.09 percentage points less often** than None and offers future contact **6.55 points more often**. The equal-weight score is **0.27 points lower**.
- At equal weights, Persona moves from third to first after standardization. It leads by **0.092 score points** and reaches **0.186 points** at its most favorable weight under the common composition.
- The pooled overlap and prompt-group margins identify a weighted mean of within-group offer-rate gaps of **23.65 percentage points**, with offers more frequent in replies without validation. Some model- and turn-level contrasts are identified as ranges.

## Materials

| Material | Contents |
| --- | --- |
| [Retained data](docs/data/retained/) | Aggregate counts and rates, archived projections, and coding-agreement and sensitivity summaries |
| [Derived tables](docs/tables/derived/) | Full code-rate contrasts, recovered profiles, exact weights, and endpoint witnesses |
| [Current figures](docs/figures/) | Thirteen figures in PDF and SVG |
| [Early Palette 288 tables](docs/tables/palette288/) | Earlier Tables 2, 3 and 6–24 as individual CSVs and one bookmarked PDF |

The [materials index](DATA.md) describes the files individually and identifies each historical table by its number and page in the early manuscript.

## Citation

```bibtex
@unpublished{liuShenTheTie,
  title  = {The Tie That Wasn't: How Weighting and Sample Composition
            Flip Rankings of Supportive Replies},
  author = {Liu, Ruiqi and Shen, Caoyi and Chen, Yijing
            and Kang, Yanlan and Yang, Tianchen},
  note   = {Manuscript}
}
```
