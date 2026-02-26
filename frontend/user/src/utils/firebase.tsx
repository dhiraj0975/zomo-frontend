// utils/firebase.ts

import { initializeApp } from 'firebase/app';
import { getMessaging, getToken, onMessage } from 'firebase/messaging';
import { NULL } from '@common/constants/defaults';
import { QueryFnType } from '@/api';

/* -------------------------------------------------------------------------- */
/*                               Firebase Config                               */
/* -------------------------------------------------------------------------- */

const firebaseConfig: any = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_PUBLIC_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_MESSAGIND_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_PUBLIC_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_MEASUREMENT_ID,
};

/* -------------------------------------------------------------------------- */
/*                         Initialize Firebase App                             */
/* -------------------------------------------------------------------------- */

export const firebaseApp = initializeApp(firebaseConfig);

/* -------------------------------------------------------------------------- */
/*                        Request & Register FCM Token                         */
/* -------------------------------------------------------------------------- */

export const requestForToken = async (): Promise<string | null> => {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
    return NULL;
  }

  try {
    const encodedFirebaseConfig = encodeURIComponent(
      JSON.stringify(firebaseConfig),
    );

    // Register service worker explicitly
    const registration = await navigator.serviceWorker.register(
      `/firebase-messaging-sw.js?firebaseConfig=${encodedFirebaseConfig}`,
    );

    const messaging = getMessaging(firebaseApp);

    const vapidKey: any =
      process.env.NEXT_PUBLIC_FIREBASE_PUBLIC_WEB_PUSH_CERTIFICATES;

    const token = await getToken(messaging, {
      vapidKey,
      serviceWorkerRegistration: registration,
    });

    if (!token) {
      console.warn('[FCM] Token not generated');
      return NULL;
    }

    return token;
  } catch (error) {
    console.error('[FCM] requestForToken error:', error);
    return NULL;
  }
};

/* -------------------------------------------------------------------------- */
/*                  Initialize Notifications (After Login)                     */
/* -------------------------------------------------------------------------- */

export const initializeNotifications = async (
  addUpdateQuery: QueryFnType,
  userId: any,
): Promise<void> => {
  try {
    if (typeof window === 'undefined') return;

    const permission = await Notification.requestPermission();
    if (permission !== 'granted') {
      console.warn('[FCM] Notification permission denied');
      return;
    }

    const token = await requestForToken();
    if (!token) return;

    // Save device token to backend
    await addUpdateQuery('auth/add-device-token', {
      user_id: userId,
      token,
    });
  } catch (error) {
    console.error('[FCM] initializeNotifications error:', error);
  }
};

/* -------------------------------------------------------------------------- */
/*                  Foreground Message Listener (GLOBAL)                       */
/* -------------------------------------------------------------------------- */

export const listenToForegroundMessages =
  () // callback?: (payload: any) => void,
  : void => {
    if (typeof window === 'undefined') return;

    try {
      const messaging = getMessaging(firebaseApp);

      onMessage(messaging, (payload) => {
        // add browser notification
        new Notification(payload.data?.title || 'Notification', {
          body: payload.data?.body || '',
          icon: payload.data?.icon || '/favicon.ico',
          badge: payload.data?.badge || '/favicon.ico',
          data: payload.data?.url || '/',
        });

        // callback?.(payload);
      });
    } catch (error) {
      console.error('[FCM] Foreground listener error:', error);
    }
  };
