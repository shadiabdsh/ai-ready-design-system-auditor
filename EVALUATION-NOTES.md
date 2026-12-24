# What the evidence establishes

v0.4, experimental research prototype. Scanner SHA-256: `bd84f0cd4ad458ac9282e102eb89f78bc0a467f79b3fa8772f9349f1deb2b7ac`. The public packaging changes the status label, documentation and build packaging, not the scanner.

## Static source coverage

| Bounded source set | Scanned files | Found | Unknown | Gaps |
|---|---:|---:|---:|---:|
| Carbon React Button | 6 | 6 | 10 | 0 |
| Clarity Angular | 74 | 6 | 10 | 0 |
| CMS Core | 55 | 8 | 8 | 0 |
| PatternFly | 48 | 6 | 10 | 0 |
| Ant Design | 24 | 5 | 11 | 0 |
| Salesforce SLDS2/LBC | 79 | 3 | 13 | 0 |
| Salesforce starter and native guidance | 13 | 4 | 12 | 0 |
| Friday Angular | 26 | 5 | 11 | 0 |

These partial static scans do not rank design systems. Only Carbon and Clarity source snapshots are bundled for direct reproducibility; the other rows are research summary observations, not bundled source corpora. Native guidance and real component contracts often use formats the custom manifest checks cannot recognize. Clarity's V2 missed authored role, aria-label and ArrowDown tests. PatternFly's D4 matched unrelated text, so the frozen Found count includes a false positive. Ant Design's typed token inventory was outside the supported parser. Unknown means evidence was not recognized in the scoped scan, not that a design system is unready. No upstream tests were executed for the static scans.

## Matched generation trials, Clarity

An initial source-only pair received the same fictional task and identical upstream source access; the guided condition also received a separately prepared evidence navigation map. Both scored 10/10 on a predefined static rubric. The initial review was condition-visible; an anonymized re-review reproduced the tie. Exact model identifier and effective settings were not captured.

In three follow-up fictional enterprise tasks, six separate AI sessions produced original Angular implementations with the same pinned Clarity source access. Guided runs also received the navigation map. All six compiled successfully against Clarity Angular/UI 19.0.0 and Angular 22.3.2. Browser interaction checks were performed by an AI session under Shadi Abd's direction; a separate AI-session reviewer scored anonymized candidates and recorded results using a fixed rubric. No explicit condition clue was observed.

| Task | Plain | Guided |
|---|---:|---:|
| Destructive confirmation | 6/6 | 6/6 |
| Staged filters | 6/6 | 6/6 |
| Overflow menu | 6/6 | 6/6 |
| Total | 18/18 | 18/18 |

Adding the map made no measurable difference on these three tasks; both conditions could use Clarity's strong native AI guidance. This does not show equivalence or that the map is useless or useful in other settings. Both themes and selected keyboard interactions were checked; not full accessibility compliance, cross-browser testing, or screen-reader testing. No human participant study, production adoption, or improved output is established. Technical evidence archives are maintained separately; the public repository includes the frozen scanner and bounded source samples, not private reports.

## Next step

Ask three to five design-system practitioners what they would do after reading these findings, and whether an Unknown result changes the next action. Future native-format adapters and harder matched trials should follow real feedback rather than tuning the score.
