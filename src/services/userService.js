import { collection, doc, getDocs, query, updateDoc } from 'firebase/firestore';
import { db } from '@/firebase/config';
import { firebaseReady } from '@/firebase/config';

const ensureFirebase = () => {
  if (!firebaseReady || !db) {
    throw new Error('Firebase no está configurado correctamente.');
  }
};

export const userService = {
  async getUsers() {
    ensureFirebase();
    const snapshot = await getDocs(collection(db, 'users'));
    return snapshot.docs.map((document) => document.data());
  },

  async getAdmins() {
    ensureFirebase();
    const snapshot = await getDocs(query(collection(db, 'users')));
    return snapshot.docs.map((document) => document.data()).filter((user) => user.rol === 'admin');
  },

  async updateRole(userId, role) {
    ensureFirebase();
    return updateDoc(doc(db, 'users', userId), { rol: role });
  },
};