import type { AnySyncFunction } from '@zokugun/ts-type-lite';

import { isConstructor } from './is-constructor.js';

export function isSyncFunction(item: unknown): item is AnySyncFunction {
	if(typeof item !== 'function' || isConstructor(item)) {
		return false;
	}

	return item.constructor.name !== 'AsyncFunction' && item.constructor.name !== 'GeneratorFunction' && item.constructor.name !== 'AsyncGeneratorFunction';
}
