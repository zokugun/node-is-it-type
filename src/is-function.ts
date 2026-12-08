import { isConstructor } from './is-constructor.js';

export function isFunction<T extends Function = Function>(item: unknown): item is T {
	return typeof item === 'function' && !isConstructor(item);
}
