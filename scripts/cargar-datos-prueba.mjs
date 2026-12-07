#!/usr/bin/env node
// Carga los datos de prueba (PRD S15) en Firestore con la cuenta admin global (D3).
//
//   npm run datos                      Carga o actualiza actividades y retos de datos-prueba/
//   npm run datos -- --vaciar retos    Borra todos los documentos de una colección (para mostrar el estado vacío)
//
// Lee la configuración de .env (npm run datos usa node --env-file=.env). Nunca imprime los valores.

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { initializeApp } from 'firebase/app';
import { getAuth, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { collection, deleteDoc, doc, getDocs, getFirestore, setDoc } from 'firebase/firestore';

const RAIZ = join(fileURLToPath(new URL('.', import.meta.url)), '..');
const COLECCIONES = { actividades: 'actividades.json', retos: 'retos.json' };

const requeridas = [
  'EXPO_PUBLIC_FIREBASE_API_KEY',
  'EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN',
  'EXPO_PUBLIC_FIREBASE_PROJECT_ID',
  'EXPO_PUBLIC_FIREBASE_APP_ID',
  'ADMIN_CORREO',
  'ADMIN_CONTRASENA',
];
const faltan = requeridas.filter((nombre) => !process.env[nombre]);
if (faltan.length) {
  console.error(`✕ Faltan variables en .env: ${faltan.join(', ')}. Copia .env.example como .env y complétalas.`);
  process.exit(1);
}

const app = initializeApp({
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
});
const auth = getAuth(app);
const db = getFirestore(app);

async function vaciar(nombre) {
  const documentos = await getDocs(collection(db, nombre));
  await Promise.all(documentos.docs.map((d) => deleteDoc(d.ref)));
  console.log(`✓ ${nombre}: ${documentos.size} documentos borrados`);
}

async function cargar(nombre, archivo) {
  const contenido = JSON.parse(readFileSync(join(RAIZ, 'datos-prueba', archivo), 'utf8'));
  const lista = contenido[nombre];
  await Promise.all(lista.map(({ id, ...datos }) => setDoc(doc(db, nombre, id), { ...datos, esPrueba: true })));
  console.log(`✓ ${nombre}: ${lista.length} documentos de prueba cargados`);
}

try {
  await signInWithEmailAndPassword(auth, process.env.ADMIN_CORREO, process.env.ADMIN_CONTRASENA);
  const indice = process.argv.indexOf('--vaciar');
  if (indice !== -1) {
    const nombre = process.argv[indice + 1];
    if (!COLECCIONES[nombre]) throw new Error(`Colección desconocida: ${nombre}. Usa actividades o retos.`);
    await vaciar(nombre);
  } else {
    for (const [nombre, archivo] of Object.entries(COLECCIONES)) await cargar(nombre, archivo);
  }
  await signOut(auth);
  process.exit(0);
} catch (error) {
  const codigo = error?.code ?? '';
  if (codigo === 'permission-denied') {
    console.error('✕ Firestore negó la escritura. ¿Existe el documento admins/{uid} de la cuenta admin y están publicadas las reglas de firestore.rules?');
  } else if (codigo.startsWith('auth/')) {
    console.error(`✕ No se pudo entrar con la cuenta admin (${codigo}). Revisa ADMIN_CORREO y ADMIN_CONTRASENA en .env.`);
  } else {
    console.error(`✕ ${error?.message ?? error}`);
  }
  process.exit(1);
}
