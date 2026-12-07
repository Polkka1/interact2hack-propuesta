import AsyncStorage from '@react-native-async-storage/async-storage';
import { getApp, getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import { getAuth, getReactNativePersistence, initializeAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';

// La configuración sale de .env (nunca del repositorio). Expo solo pasa a la app las variables EXPO_PUBLIC_*,
// y hay que leerlas con process.env.NOMBRE literal para que el bundler las reemplace.
const configuracion = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

/** Falso si falta alguna variable de .env: la app muestra «Falta configurar Firebase» en lugar de fallar. */
export const firebaseConfigurado = Object.values(configuracion).every((valor) => Boolean(valor));

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;

if (firebaseConfigurado) {
  if (getApps().length === 0) {
    app = initializeApp(configuracion);
    // La sesión se guarda en el teléfono para que siga abierta al volver a abrir la app (H1.3).
    auth = initializeAuth(app, { persistence: getReactNativePersistence(AsyncStorage) });
  } else {
    app = getApp();
    auth = getAuth(app);
  }
  db = getFirestore(app);
}

export function obtenerAuth(): Auth {
  if (!auth) throw new Error('Firebase no está configurado: revisa .env');
  return auth;
}

export function obtenerDb(): Firestore {
  if (!db) throw new Error('Firebase no está configurado: revisa .env');
  return db;
}
