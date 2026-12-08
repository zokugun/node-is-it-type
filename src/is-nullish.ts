export function isNullish(item: unknown): item is null | undefined {
	return item === null || item === undefined;
}
