import type { BoxedPrimitive, Primitive } from '@zokugun/ts-type-lite';

import { isBoxedPrimitive } from './is-boxed-primitive.js';

export function toPrimitive(item: Primitive | BoxedPrimitive): Primitive {
	if(isBoxedPrimitive(item)) {
		return item.valueOf();
	}
	else {
		return item;
	}
}
