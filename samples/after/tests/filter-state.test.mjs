import {test} from 'node:test';import assert from 'node:assert/strict';
import {commitFilter} from '../components/filter-state.mjs';
test('FILTER-01: Apply commits the draft',()=>assert.deepEqual(commitFilter(['all'],['new'],'apply'),['new']));
test('FILTER-01: Cancel restores the prior committed selection',()=>assert.deepEqual(commitFilter(['all'],['new'],'cancel'),['all']));
