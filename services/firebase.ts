import { initializeApp, getApps, getApp } from 'firebase/app';
import { initializeAuth, getAuth} from 'firebase/auth';

// @ts-ignore Firebase 12.19.0: exportación React Native no reconocida por TypeScript
import { getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyBeJ3_hABLyfaBD4D1NL-UzHfgOyiunsZg',
  authDomain: 'veterinariainterfaces3.firebaseapp.com',
  projectId: 'veterinariainterfaces3',
  storageBucket: 'veterinariainterfaces3.firebasestorage.app',
  messagingSenderId: '323242753044',
  appId: '1:323242753044:web:c86c8827c16a2f688afb01',
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = (() => {
  try {
    return initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    });
  } catch {
    return getAuth(app);
  }
})();

export const db = getFirestore(app);
