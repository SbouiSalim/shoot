import { Location } from 'react-router-dom';

import { getHierarchicalFromPath } from '@/helpers';

export const getLabelsFromPath = (location: Location) => {
    const list = getHierarchicalFromPath(location.pathname);
    const urlSearchParams = new URLSearchParams(location.search);
    const params = Object.fromEntries(urlSearchParams.entries());
    if (params.sub) {
        list.splice(list.length - 1, 0, params.sub);
    }
    if (params.title) {
        list.push(params.title);
    }
    return list.slice(1);
};
