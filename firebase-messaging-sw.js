/* global importScripts, firebase, clients */
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: 'AIzaSyCGcJHGz70s6lfvX44KTxpworsMCqB-GdQ',
  authDomain: 'piandpixels-369a5.firebaseapp.com',
  projectId: 'piandpixels-369a5',
  storageBucket: 'piandpixels-369a5.firebasestorage.app',
  messagingSenderId: '757829479523',
  appId: '1:757829479523:web:e3978010ef16f588689c56',
});

const messaging = firebase.messaging();

// Triggered when the Android app / browser is closed or in the background
messaging.onBackgroundMessage((payload) => {
  const title = payload.data?.title || payload.notification?.title || 'Pi & Pixels Notice';
  const body =
    payload.data?.body ||
    payload.notification?.body ||
    'Open the Student Portal to view the latest update.';
  const url = payload.data?.url || 'https://piandpixels.in/#/portal';

  return self.registration.showNotification(title, {
    body,
    icon: '/icons/icon-192.png',
    badge: '/icons/icon-192.png',
    vibrate: [120, 60, 120],
    data: { url },
  });
});

// Opens (or focuses) the Student Portal when the student taps the notification
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = event.notification.data?.url || 'https://piandpixels.in/#/portal';

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(async (windowClients) => {
      for (const client of windowClients) {
        if (client.url.startsWith('https://piandpixels.in') && 'focus' in client) {
          if ('navigate' in client) {
            await client.navigate(targetUrl).catch(() => {});
          }
          return client.focus();
        }
      }
      return clients.openWindow(targetUrl);
    })
  );
});