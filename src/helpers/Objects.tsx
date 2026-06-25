type OmitKeys<T, K extends keyof T> = Omit<T, K>;

export function omitKeys<T, K extends keyof T>(
    obj: T,
    keysToRemove: K[],
): OmitKeys<T, K> {
    const omitKeySet = new Set(keysToRemove);
    const filteredObj: Partial<T> = {};

    for (const key in obj) {
        if (!omitKeySet.has(key as unknown as K)) {
            filteredObj[key] = obj[key];
        }
    }

    return filteredObj as OmitKeys<T, K>;
}
