import type { TypesLiteral } from './types.js';

import { typeOf } from './type-of.js';

export function isType(item: unknown, type: TypesLiteral): boolean {
	return typeOf(item) === type;
}
