import {
    API_KEY,
    APP_ID,
    AUTH_DOMAIN,
    MESSAGING_SENDER_ID,
    PROJECT_ID,
    STORAGE_BUCKET,
    VAPID_KEY,
} from './constants';

import { initializeApp } from 'firebase/app';
import {
    getMessaging,
    getToken,
    isSupported,
    onMessage,
} from 'firebase/messaging';

const firebaseConfig = {
    apiKey: API_KEY,
    authDomain: AUTH_DOMAIN,
    projectId: PROJECT_ID,
    storageBucket: STORAGE_BUCKET,
    messagingSenderId: MESSAGING_SENDER_ID,
    appId: APP_ID,
};

const firebaseApp = initializeApp(firebaseConfig);

const getMessagingIfSupported = async () => {
    const supported = await isSupported();
    if (!supported) return null;
    return getMessaging(firebaseApp);
};

export const getOrRegisterServiceWorker = () => {
    if ('serviceWorker' in navigator) {
        return window?.navigator?.serviceWorker
            .getRegistration('/firebase-push-notification-scope')
            .then((serviceWorker) => {
                if (serviceWorker) return serviceWorker;
                return window?.navigator?.serviceWorker?.register(
                    '/firebase-messaging-sw.js',
                    {
                        scope: '/firebase-push-notification-scope',
                    },
                );
            });
    }
    throw new Error('The browser doesn`t support service worker.');
};

export const getFirebaseToken = () =>
    getMessagingIfSupported().then((messaging) => {
        if (!messaging)
            throw new Error('The browser doesn`t support Firebase Messaging.');
        return getOrRegisterServiceWorker().then((serviceWorkerRegistration) =>
            getToken(messaging, {
                vapidKey: VAPID_KEY,
                serviceWorkerRegistration,
            }),
        );
    });

export const onForegroundMessage = () =>
    getMessagingIfSupported().then((messaging) => {
        if (!messaging)
            throw new Error('The browser doesn`t support Firebase Messaging.');
        return new Promise((resolve) =>
            onMessage(messaging, (payload) => resolve(payload)),
        );
    });
