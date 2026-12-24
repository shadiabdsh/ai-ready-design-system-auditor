# Filter panel
## When to use
Use this component for multiple staged filters. Do not use it for immediate single-toggle preferences.
The Apply action commits the draft selection. Cancel leaves the prior committed value intact.
Use only the documented standard or compact variant. Disabled actions must remain unavailable.
Product scope: Admin (fictional); designated owner: Product Design.
If no documented pattern exists, stop and request approval from Design System Lead.

## API
FilterPanel({onApply, onCancel, disabled, variant}); callbacks commit or discard the staged values.
## States
Standard and compact; disabled Apply cannot commit. Draft, committed, canceled, and clear behavior are separate.
## Accessibility
Use semantic buttons and preserve keyboard focus on dismissal; manual verification remains outstanding.
## Examples
`<FilterPanel variant="standard" onApply={commit} onCancel={discard} />`.
