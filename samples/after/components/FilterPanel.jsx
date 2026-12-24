// Fictional sample; React-style source, not a deployed product.
export function FilterPanel({ onApply, onCancel, disabled = false, variant = 'standard' }) {
  return <section data-variant={variant} className="filter-panel">
    <button disabled={disabled} className="action-primary" onClick={onApply}>Apply</button>
    <button onClick={onCancel}>Cancel</button>
  </section>;
}
