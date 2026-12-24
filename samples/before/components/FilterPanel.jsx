// Fictional sample. Functional UI shell; policy is implicit.
export function FilterPanel({ onApply, onCancel, disabled }) {
  return <section><button disabled={disabled} style={{background:'#1463d6'}} onClick={onApply}>Apply</button><button onClick={onCancel}>Cancel</button></section>;
}
