import { Outlet } from 'react-router-dom';

import { MainContainer } from './styles';

import MainLayout from '@/layouts/mainLayout/mainLayout';

const Main = () => {
    return (
        <MainContainer>
            <MainLayout>
                <Outlet />
            </MainLayout>
        </MainContainer>
    );
};

export default Main;
