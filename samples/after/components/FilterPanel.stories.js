import { FilterPanel } from './FilterPanel.jsx';
export default { title:'Controls/FilterPanel', component:FilterPanel, argTypes:{ variant:{ options:['standard','compact'] }, disabled:{ control:'boolean' } } };
export const Standard = {args:{variant:'standard',disabled:false}};
export const Compact = {args:{variant:'compact',disabled:false}};
