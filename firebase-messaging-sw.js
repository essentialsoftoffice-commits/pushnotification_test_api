importScripts('https://www.gstatic.com/firebasejs/9.1.3/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.1.3/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyCvA5ay0FIeNDauTQgUxnhsQhjHDnm2qis",
  authDomain: "test-ansh-53405.firebaseapp.com",
  projectId: "test-ansh-53405",
  storageBucket: "test-ansh-53405.firebasestorage.app",
  messagingSenderId: "4028595141",
  appId: "1:4028595141:web:4f14ea6ac51dda7f7ee9ac"
});

const messaging = firebase.messaging();

// Handle background push messages
messaging.onBackgroundMessage(function(payload) {
  console.log('[firebase-messaging-sw.js] Background message ', payload);

  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: '/firebase-logo.png',
    data: {
      click_action: payload.data.click_action
    }
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});

// Open link when notification is clicked
self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  event.waitUntil(
    clients.openWindow(event.notification.data.click_action)
  );
});

