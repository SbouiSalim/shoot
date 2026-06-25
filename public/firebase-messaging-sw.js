importScripts(
    'https://www.gstatic.com/firebasejs/9.10.0/firebase-app-compat.js',
);
importScripts(
    'https://www.gstatic.com/firebasejs/9.10.0/firebase-messaging-compat.js',
);

const firebaseConfig = {
    apiKey: 'AIzaSyCC5pSpGadJDpb4BsyYawz3Ptf589p89n0',
    authDomain: 'shoot-tuintek.firebaseapp.com',
    projectId: 'shoot-tuintek',
    storageBucket: 'shoot-tuintek.appspot.com',
    messagingSenderId: '211110442108',
    appId: '1:211110442108:web:a4f146bedc0ac2295645f9',
};

firebase.initializeApp(firebaseConfig);

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
    const notificationTitle = payload.notification.title;
    const notificationOptions = { body: payload.notification.body };
    self.registration.showNotification(notificationTitle, notificationOptions);
});
