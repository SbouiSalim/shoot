import { getHierarchicalFromPath } from '@/helpers';

export const getPathname = (current: string, pathname: string) => {
    const currentTab = getHierarchicalFromPath(current);

    if (currentTab.length === 1 && pathname === 'main') {
        return true;
    }

    const target = currentTab.find(
        (item) => item !== 'main' && item === pathname,
    );
    if (target) {
        return true;
    }
    return false;
};
