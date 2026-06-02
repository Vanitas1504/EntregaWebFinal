import {
  createUserWithEmailAndPassword,
  browserLocalPersistence,
  browserSessionPersistence,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  setPersistence,
  updateProfile,
} from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { auth, db, setupFirebasePersistence } from '@/firebase/config';
import { firebaseReady } from '@/firebase/config';

const ensureFirebase = () => {
  if (!firebaseReady || !auth || !db) {
    throw new Error('Configura las variables de entorno de Firebase antes de usar la aplicación.');
  }
};

export const authService = {
  async register({ nombre, correo, password }) {
    ensureFirebase();
    await setupFirebasePersistence();
    const credential = await createUserWithEmailAndPassword(auth, correo, password);
    await updateProfile(credential.user, { displayName: nombre });
    await setDoc(doc(db, 'users', credential.user.uid), {
      id: credential.user.uid,
      nombre,
      correo,
      rol: 'usuario',
      fechaRegistro: serverTimestamp(),
    });
    return credential.user;
  },

  async login({ correo, password, rememberSession = true }) {
    ensureFirebase();
    await setPersistence(auth, rememberSession ? browserLocalPersistence : browserSessionPersistence);
    const credential = await signInWithEmailAndPassword(auth, correo, password);
    return credential.user;
  },

  async sendResetPassword(correo) {
    ensureFirebase();
    return sendPasswordResetEmail(auth, correo);
  },

  async logout() {
    ensureFirebase();
    return signOut(auth);
  },

  async getUserProfile(uid) {
    ensureFirebase();
    const snapshot = await getDoc(doc(db, 'users', uid));
    return snapshot.exists() ? snapshot.data() : null;
  },

  async upsertUserProfile(uid, values) {
    ensureFirebase();
    return setDoc(doc(db, 'users', uid), values, { merge: true });
  },
};