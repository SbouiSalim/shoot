/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from 'react';

import { Route, Routes } from 'react-router-dom';

import { Typography } from '@mui/material';

import { useTheme } from '@/hooks';
import { AuthRoutes, MainRoutes } from '@/routes';

import { Button, Message, Row } from './components';
import { useAddTokenMutation } from './graphql/types';
import { getFirebaseToken, onForegroundMessage } from './utils/firebase';

import { toast, Toaster } from 'sonner';

function App() {
    const { dir, darkMode } = useTheme();
    const isNotificationSupported =
        typeof window !== 'undefined' && 'Notification' in window;
    const [showNotificationBanner, setShowNotificationBanner] = useState(
        isNotificationSupported && Notification.permission === 'default',
    );
    const [addToken] = useAddTokenMutation();
    const handleGetFirebaseToken = async () => {
        if (!isNotificationSupported) return;
        const permission = await Notification.requestPermission();
        const firebaseToken = await getFirebaseToken();
        if (permission === 'granted') {
            if (firebaseToken) {
                setShowNotificationBanner(false);
                await addToken({
                    variables: {
                        addTokenInput: {
                            device_token: firebaseToken,
                            platform: 'WEB',
                        },
                    },
                });
            }
        }
    };
    useEffect(() => {
        if (!isNotificationSupported) return;
        handleGetFirebaseToken();
        onForegroundMessage()
            .then((payload: any) => {
                toast(<Message notification={payload.notification} />);
            })
            .catch((err) => console.error(err));
    }, []);

    return (
        <>
            <Routes>
                <Route
                    path="/*"
                    element={
                        <>
                            {showNotificationBanner && (
                                <Row
                                    p={1}
                                    gap={3}
                                    justifyContent="center"
                                    alignItems="center"
                                    sx={(theme) => ({
                                        borderInlineStart: `2px solid ${theme.palette.primary.light}`,
                                    })}
                                >
                                    <Typography>
                                        The app needs permission to
                                    </Typography>
                                    <Button
                                        size="small"
                                        variant="outlined"
                                        onClick={handleGetFirebaseToken}
                                    >
                                        enable push notifications
                                    </Button>
                                </Row>
                            )}
                            <MainRoutes />
                        </>
                    }
                />
                <Route path="/auth/*" element={<AuthRoutes />} />
            </Routes>
            <Toaster
                visibleToasts={9}
                dir="auto"
                richColors={darkMode}
                closeButton
                position={dir === 'ltr' ? 'bottom-left' : 'bottom-right'}
            />
        </>
    );
}

export default App;
