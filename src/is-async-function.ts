import type { AnyAsyncFunction } from '@zokugun/ts-type-lite';

export function isAsyncFunction(item: unknown): item is AnyAsyncFunction {
	return typeof item === 'function' && 'constructor' in item && item.constructor.name === 'AsyncFunction';
}
