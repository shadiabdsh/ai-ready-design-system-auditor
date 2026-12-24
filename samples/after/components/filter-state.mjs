export function commitFilter(applied,draft,action) {
  return action==='apply' ? [...draft] : [...applied];
}
