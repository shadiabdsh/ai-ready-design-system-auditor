# AI-Ready Design System Auditor · v0.4 research prototype
A deterministic prototype of Shadi Abd's four-layer model (Define, Map, Contextualize, Verify), from [Your Design System Isn't AI-Ready Yet](https://www.designsystemscollective.com/your-design-system-isnt-ai-ready-yet-4651dfbf580d). This is an experimental, open-source research prototype, not a maturity certification. The scanner is frozen at the version used in the public-source evaluation.

## What it does

Inspect source files for 16 bounded signals across four layers. Use the evidence ledger to see what the scanner recognizes, what fails within a declared scope, and what remains unknown. Source files are read locally, never uploaded or executed by the tool. This is not an AI model, a Figma connector, or a substitute for practitioner judgment.

## Run locally
Node.js 20+; repository walk requires a Node version supporting recursive Dirent traversal with `parentPath` (Node 22 recommended). A modern browser is sufficient for the built dashboard. No dependencies or model calls.
- `node build.mjs` regenerates deployable `dist/` from editable `src/` and the sample folders.
- `node cli.mjs samples/carbon` scans a six-file pinned Carbon snapshot.
- `node cli.mjs samples/before --complete` and `node cli.mjs samples/after --complete` scan intentionally constructed fictional fixtures. Omit `--complete` unless the selected corpus is the complete assessment scope.
- `node --test tests/*.test.mjs samples/after/tests/filter-state.test.mjs` runs regression and independent fixture-state checks.
- `python -m http.server 8000 --directory dist` then open http://localhost:8000. Select sample or local files/folder, filter results, expand evidence, export JSON.

## v0.4 maintenance and freeze
The 16-check scanner is frozen for external evaluation. No new checks. V1 recognizes balanced multiline expect calls, promise modifiers and direct assert syntax; C4 accepts normalized relative paths and positive loading separated from unrelated negative constraints; D5 accepts explicit no-props contracts; unclear routing and constant-only rule-test references remain unknown and need human review. V3 is static linkage, not semantic rule verification; semantic rule coverage and runtime accessibility are not verified by the scanner. Ten targeted regressions added (56 total tests including original/adapted and prior regressions). Scanner SHA-256: `bd84f0cd4ad458ac9282e102eb89f78bc0a467f79b3fa8772f9349f1deb2b7ac`.

### External design system: Clarity Angular
The frozen scanner was run on real upstream Clarity Angular, pinned commit [a4f4f48f](https://github.com/vmware-clarity/ng-clarity/tree/a4f4f48f4cdf0e95a1761620cabac8dc5e72f87a). We selected Button + Input implementation, tests, Storybook stories, core tokens, AI guidance, Figma token configuration, README and license notices before scanning. All 75 original files verified against Git blob IDs; 74 supported files parsed and one HTML file skipped. No custom audit manifest was added. Six evidence signals, ten unknown, zero gaps in a partial snapshot. Native AI entry instructions and component guides exist: custom manifest-dependent checks cannot recognize them automatically. Unknown is a scanner/assessment boundary, not an assessment of Clarity quality. See `samples/clarity-provenance.json`, `samples/clarity-report.json`, and external evaluation report. Clarity source is MIT licensed (license and notice retained); no fonts included. No Clarity affiliation or endorsement.

## Earlier v0.3 changes
No new checks. The same 16 checks now use stricter static evidence:
- D5 rejects one-character filler and accepts substantive nested subsections under API or other contract headings.
- C4 requires visible affirmative loading instructions, rejects negated/hidden references, and flags conflicting loading modes for the same source.
- C1 and V3 require a matching rule identifier in the visible source and an assertion-bearing test file, not just a manifest link. This is lexical traceability, not proof that an assertion actually verifies that policy.
- V1 requires a recognized test call and assertion signal; empty tests and the reproduced regex-literal false positives no longer count. D4 ties usage language to UI context rather than a nearby unrelated term. V4 normalizes CSS property casing.
- The old v0.2 After sample now exposes C1, V3 and C4 gaps. In the new fixture, FILTER-01 is explicit in the always-loaded rule document and assertion-test names; its optional component contract is separately routed. V2 stays a gap. The fixture is deliberately constructed and not a real-world effectiveness measure.

## Earlier changes in v0.2
- Fixed five reproducible v0.1 findings from the Claude review: commented-out test calls, accessibility TODO comments, repository formatting mistaken for UI guidance, README accepted as an implementation entry, and CSS tokens without a trailing semicolon. Invalid JSON now has a visible report-level warning and explicitly unassessed manifest-dependent checks. Source lives in `src/`, with a reproducible build and a favicon.
- D5 **Component contract coverage**: verifies the declared sample pairs and presence of non-placeholder usage, API, states, accessibility and example sections. It cannot judge full accuracy or semantic completeness.
- V4 **Scoped approved-token compliance**: checks simple CSS declaration values only in the declared properties/files against the approved CSS variable inventory and explicit literal exceptions. Unknown compound values are surfaced without marking pass. Does not evaluate runtime cascade, generated styles, every design token format or unscoped files. No suggested token substitution without unambiguous evidence.
- C4 **Context delivery and loading**: checks the declared context routes, owners, sources, intent/mechanism/timing, explicit always-on constraint route and agent entry references; an on-demand route requires a trigger. It establishes static declarations, not actual runtime loading or agent adherence.

## Evidence model
16 bounded checks. Evidence found means a supported signal or scoped declaration is present/consistent, not certification, full completeness, correctness, or compliance. Gap means an explicit declaration fails or evidence is absent in a user-declared complete scope. Unknown means insufficient evidence or unsupported syntax. No arbitrary maturity percentage. File/line evidence is supplied when detected. The scanner is a conservative text-based prototype; it does not fully parse arbitrary programming languages or execute uploaded code. All dashboard inputs stay local.

Optional `design-system.audit.json`: see `samples/after/design-system.audit.json`. Paths are local to the supplied snapshot, relative to the manifest directory or the scan root. Existing schema records: mappings (designId/code/story), frameworks (name/entry), rules (id/scope/owner/source), exceptions (id/scope/owner/rationale/source), deprecations (component/replacement/owner), escalation (onMissingRule/owner/source), verification (ruleId/test/command). The candidate extends this prototype format:
- `componentContracts`: each record names an existing implementation `component` and Markdown `spec`; the content needs headings for Usage, API/Props, States/Variants, Accessibility and Examples. Nested content is included; very short filler is rejected, but semantic quality is not established. Other heading styles may not be recognized.
- `tokenPolicy`: exact `files` (CSS only), `properties`, `approvedTokens` (`--name` declarations present in supplied token sources), optional `allowedLiterals` (exact normalized values). For example, zero can be an intentional exception, not a universal decision.
- `contextDelivery`: `agentEntry` (local Markdown document) and `routes` (unique id, `intent` constraint/guideline/framing/workflow, `mechanism` rule/doc/skill/mcp, `load` always/on-demand, owner, source; on-demand must have a trigger). A critical constraint must be always available through the rule mechanism and named by a visible affirmative loading instruction from the agent entry. The same source cannot have conflicting loading modes. Mechanisms and delivery behavior are project-specific; verify in the actual tool.
These are candidate conventions, not industry standards or proof of tool activation. Unsupported materials remain unknown unless explicit declared requirements fail.

## Results and limitations
- Carbon React Button: six unchanged original files at commit `b676983f4e0ae6be892301676ffdafae900d7f9f`, Apache-2.0 notices and pinned SHA-256 in `samples/carbon-provenance.json`. 6 found, 0 gaps, 10 unknown. The three new checks lack declared scope in this partial source; no negative judgment about Carbon.
- Candidate fictional filter panel: before 2 found / 14 gaps; after 15 found / 1 gap. The after fixture added candidate contracts, a scoped CSS policy, and a declared context delivery map. Existing original v0.1 results (13 checks) are not numerically comparable to the expanded rubric. The remaining accessibility gap is deliberately preserved; documentation is not proof of executed accessibility testing.
- 56 tests pass: 14 adapted original tests, 17 v0.2 additions, 15 v0.3 additions and 10 v0.4 additions covering the reproduced defects, manifest warning, scoped token compliance, contract sections and context routing (including negative and unknown cases).
- This is not evidence that AI output improves. In a separate source-only Clarity pair, both conditions scored 10/10. Three additional compiled, behavior-tested tasks tied at 18/18 for plain and guided conditions. Both had Clarity’s native AI guidance; the task set did not distinguish the conditions. See [evaluation notes](EVALUATION-NOTES.md). Actual Figma/Storybook connectors, real agent retrieval, richer language syntax, version drift detection and practitioner testing remain future work.

## Research inputs (acknowledged, not copied)
- Shadi Abd's original article, linked above, supplies the governing four-layer model.
- Hardik Pandya, [Expose your design system to LLMs](https://hvpandya.com/llm-design-systems): inspiration for token-use and explicit spec checks.
- Tayler Ramsay, [whitepaper summary](https://www.linkedin.com/posts/tayler-ramsay_ai-ready-frontend-design-systems-whitepaper-activity-7394833428459933696-Go_R): emphasis on component contracts. The complete attachment was not reviewed.
- Jordan Martinuzzi's AI-Ready Design Systems summary (based on Diana Wolosin's [NN/g AI-Ready Design Systems course](https://www.nngroup.com/contents/self-paced-courses/ai-ready-design-systems/)): context intent and timing prompted C4. The original PDF is not redistributed. This project is independently implemented and not affiliated with or endorsed by these authors or NN/g.
- Separate Claude-session feedback supplied by Shadi prompted the v0.2 and v0.3 regression cases above, not human user testing.

## License

Original auditor code, documentation and fictional fixtures are made available under the [MIT License](LICENSE). The bundled open-source Carbon and Clarity snapshots and derived packaged copies retain their original licenses and notices; see [Third-party notices](THIRD-PARTY-NOTICES.md). No employer source files or private research material are included.

## Feedback

This prototype is being shared for design-system practitioner review. If you try it, I would especially value your feedback on these questions:

- Which finding would change what you inspect or fix next?
- Which Unknown results are helpful, and which are too vague or miss evidence your system already has?
- What source conventions do you use for component contracts, tokens and AI-context delivery?

Please use [my website contact page](https://shadiabd.com/contact/) or [LinkedIn](https://www.linkedin.com/in/shadi-abd/), or open an issue. Do not share proprietary code or sensitive files in public issues.

The four-layer framework and product direction are by Shadi Abd; AI sessions assisted implementation, regression testing, source evaluation and critique. No practitioner usability or adoption results are claimed.
