import { ReactNode } from 'react';

import { Navigate, useLocation } from 'react-router-dom';

import Loading from '@/components/Commons/Loading/loading';
import { useAuth } from '@/hooks';

interface StadiumGuardProps {
    children: ReactNode;
}

export const StadiumGuard = ({ children }: StadiumGuardProps) => {
    const { User, Loading: authLoading, adminView } = useAuth();
    const { pathname } = useLocation();

    // Show loading while auth is being determined
    if (authLoading) {
        return <Loading />;
    }

    // Allow access to my-stadiums routes even without a stadium selected
    if (pathname.startsWith('/my-stadiums')) {
        return <>{children}</>;
    }

    // Check if user has a current stadium selected
    const hasStadiumSelected = User?.currentStadium?.stadium_id;

    // If no stadium is selected, redirect to my-stadiums
    if (!hasStadiumSelected && !adminView) {
        return <Navigate to="/my-stadiums" replace />;
    }

    return <>{children}</>;
};
