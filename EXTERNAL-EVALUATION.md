# Clarity Angular — external evidence assessment
Date: December 23, 2026 (Pacific). Research prototype. No affiliation with or endorsement by Clarity, VMware or Broadcom.

## Why Clarity
Clarity is a real open-source enterprise Angular design system; the public site and repository link design guidance, implemented components, tokens and Storybook. Upstream origin: https://clarity.design/ and https://github.com/vmware-clarity/ng-clarity. Pinned revision: https://github.com/vmware-clarity/ng-clarity/tree/a4f4f48f4cdf0e95a1761620cabac8dc5e72f87a. Clarity is developed within VMware Cloud Foundation at Broadcom. License and notices included with original source.

## Method
Before scanning, we chose the whole supported set under the Button and Input folders, matching Storybook folders, core token files, native AI guidance, Figma token configuration, and root README/license/notices. 75 files were fetched unchanged and verified against the pinned Git blob hashes; 74 supported files were parsed, 1 HTML file skipped. No generated manifest or normalization was added. The v0.4 scanner definitions were frozen before inspecting the result. See provenance and saved result in samples/. Partial scope throughout; no commands from the upstream source executed.

| Layer | Evidence found | Unknown | Gap |
|---|---:|---:|---:|
| Define | 4 | 1 | 0 |
| Map | 1 | 2 | 0 |
| Contextualize | 0 | 4 | 0 |
| Verify | 1 | 3 | 0 |
| Overall | 6 | 10 | 0 |

Evidence signals: D1 1,610 declarations (not distinct or verified approved tokens), D2 source export patterns, D3 state/variant patterns, D4 usage guidance, M1 story/source name correlation, V1 assertion-bearing test signals in six of seven test files. No test execution. The ten unknowns are not "failed" design-system capabilities.

## Manual crosswalk of material the scanner does not yet understand
- `projects/angular/ai/AGENTS.md:3–7` requires loading the Clarity Angular skill before changes, with a local-file fallback. `projects/angular/ai/SKILL.md:9–45` provides always-applicable import, token, theme, privacy and accessibility rules followed by on-demand component guides. C4 remains unknown because this native convention is not a custom audit manifest. This is a scanner limitation, not a Clarity defect.
- `projects/angular/button/GUIDE.md:11–102` covers classes, semantic actions, icon names, loading behavior and imports. Button API docs and styles provide further information. D5 remains unknown because the scanner's declared component contract schema is absent, not because Clarity lacks contracts.
- `figma/figma-tokens.config.json:340–341` defines web token syntax for Figma; actual authorized Figma component correspondence remains unverified. M2 and V4 are not auto-certified by this evidence.
- `projects/angular/button/button-loading/loading-button.spec.ts:52–89` tests restoration of disabled state. Additional actual test files exist. V1 confirms syntax signals but not run or semantic coverage; V2 remains unknown. Subsequent source review confirmed a scanner miss: Clarity Button tests assert role and aria-label values, and button-group focus-handler tests dispatch ArrowDown events. These are authored tests, not executed results. See the pinned sources at projects/angular/button/button-zoneless.spec.ts and projects/angular/button/providers/button-group-focus-handler.spec.ts.
- Clarity's actual system is stronger evidence than a fixture written for this auditor. It exposes why the next design direction should be evidence adapters and human review of unsupported conventions, not a bigger numerical score.

## Boundaries
This is not a full Clarity audit, a compliance certificate, a judgment of its maintained AI skill, or evidence that AI output improves. Separate matched generation trials are summarized in EVALUATION-NOTES.md. Human participants, real runtime accessibility, and authorized design-source verification remain open.
