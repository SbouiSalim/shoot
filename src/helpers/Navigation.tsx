export const getHierarchicalFromPath = (pathname: string) => {
    const tab = pathname.split('/').map((s) => s.toString());
    return tab;
};
