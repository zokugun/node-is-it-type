export function isNonNullish<T>(item: T): item is NonNullable<T> {
	return item !== undefined && item !== null;
}
