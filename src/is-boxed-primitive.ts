import type { BoxedPrimitive } from '@zokugun/ts-type-lite';

export function isBoxedPrimitive(item: unknown): item is BoxedPrimitive {
	return item instanceof Boolean || item instanceof Number || item instanceof String || item instanceof BigInt;
}
