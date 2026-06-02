import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
  writeBatch,
  onSnapshot,
  limit,
} from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { db, storage } from '@/firebase/config';
import { firebaseReady } from '@/firebase/config';
import { STORAGE_PATHS } from '@/utils/constants';

const ensureFirebase = () => {
  if (!firebaseReady || !db || !storage) {
    throw new Error('Firebase no está configurado correctamente.');
  }
};

const normalizeFileName = (file) => `${Date.now()}-${file.name}`.replace(/\s+/g, '-');
const enableStorageUpload = import.meta.env.VITE_ENABLE_STORAGE_UPLOAD === 'true';

const fileToDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('No se pudo leer la imagen localmente.'));
    reader.readAsDataURL(file);
  });

const uploadImage = async (file, userId) => {
  ensureFirebase();
  if (!enableStorageUpload) {
    const fallbackDataUrl = await fileToDataUrl(file);
    return {
      downloadUrl: fallbackDataUrl,
      storagePath: null,
      uploadedToStorage: false,
      uploadError: null,
    };
  }

  const storageRef = ref(storage, `${STORAGE_PATHS.incidentImages}/${userId}/${normalizeFileName(file)}`);
  try {
    await uploadBytes(storageRef, file);
    const downloadUrl = await getDownloadURL(storageRef);
    return { downloadUrl, storagePath: storageRef.fullPath, uploadedToStorage: true };
  } catch (error) {
    const fallbackDataUrl = await fileToDataUrl(file);
    return {
      downloadUrl: fallbackDataUrl,
      storagePath: null,
      uploadedToStorage: false,
      uploadError: error,
    };
  }
};

const getIncidentDate = (incident) => incident.fechaCreacion || incident.createdAt || new Date(0);

const sortByDateDesc = (items) =>
  [...items].sort((a, b) => {
    const dateA = getIncidentDate(a)?.toDate ? getIncidentDate(a).toDate().getTime() : new Date(getIncidentDate(a)).getTime();
    const dateB = getIncidentDate(b)?.toDate ? getIncidentDate(b).toDate().getTime() : new Date(getIncidentDate(b)).getTime();
    return dateB - dateA;
  });

export const incidentService = {
  subscribeToIncidents({ role, userId, onData, onError }) {
    ensureFirebase();
    const baseQuery =
      role === 'admin'
        ? query(collection(db, 'incidents'))
        : query(collection(db, 'incidents'), where('usuarioId', '==', userId));

    return onSnapshot(
      baseQuery,
      (snapshot) => {
        const incidents = sortByDateDesc(snapshot.docs.map((document) => ({ id: document.id, ...document.data() })));
        onData(incidents);
      },
      onError
    );
  },

  async getIncidentsOnce({ role, userId }) {
    ensureFirebase();
    const baseQuery =
      role === 'admin'
        ? query(collection(db, 'incidents'))
        : query(collection(db, 'incidents'), where('usuarioId', '==', userId));
    const snapshot = await getDocs(baseQuery);
    return sortByDateDesc(snapshot.docs.map((document) => ({ id: document.id, ...document.data() })));
  },

  async getIncidentById(id) {
    ensureFirebase();
    const snapshot = await getDoc(doc(db, 'incidents', id));
    return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null;
  },

  async createIncident({ userId, tipo, descripcion, imageFile, ubicacionTexto, latitud, longitud }) {
    ensureFirebase();
    const { downloadUrl, storagePath } = await uploadImage(imageFile, userId);
    const incident = {
      usuarioId: userId,
      createdBy: userId,
      tipo,
      descripcion: descripcion.trim(),
      imagenURL: downloadUrl,
      fotoURL: downloadUrl,
      fotoPath: storagePath,
      ubicacionTexto: ubicacionTexto.trim(),
      location: {
        lat: latitud,
        lng: longitud,
        address: ubicacionTexto.trim(),
      },
      latitud,
      longitud,
      fechaCreacion: serverTimestamp(),
      createdAt: serverTimestamp(),
      estado: 'Reportado',
      grupoIncidente: '',
    };

    const reference = await addDoc(collection(db, 'incidents'), incident);
    return { id: reference.id, ...incident };
  },

  async updateIncidentState(incidentId, estado) {
    ensureFirebase();
    const incidentReference = doc(db, 'incidents', incidentId);
    const incidentSnapshot = await getDoc(incidentReference);
    if (!incidentSnapshot.exists()) return;

    const incident = incidentSnapshot.data();
    const batch = writeBatch(db);
    const targetIds = [incidentId];

    if (incident.grupoIncidente) {
      const groupedSnapshot = await getDocs(
        query(collection(db, 'incidents'), where('grupoIncidente', '==', incident.grupoIncidente))
      );
      groupedSnapshot.forEach((document) => targetIds.push(document.id));
    }

    targetIds.forEach((id) => batch.update(doc(db, 'incidents', id), { estado }));
    await batch.commit();
    return targetIds.length;
  },

  async groupIncidents({ incidentIds, groupName }) {
    ensureFirebase();
    const batch = writeBatch(db);
    incidentIds.forEach((incidentId) => {
      batch.update(doc(db, 'incidents', incidentId), {
        grupoIncidente: groupName,
      });
    });
    await batch.commit();
    return groupName;
  },

  async updateIncidentGroup(incidentId, groupName) {
    ensureFirebase();
    return updateDoc(doc(db, 'incidents', incidentId), { grupoIncidente: groupName });
  },

  async getDashboardSummary(role, userId) {
    const incidents = await this.getIncidentsOnce({ role, userId });
    return incidents;
  },

  subscribeToIncidentDetail(incidentId, onData, onError) {
    ensureFirebase();
    return onSnapshot(
      doc(db, 'incidents', incidentId),
      (snapshot) => {
        onData(snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null);
      },
      onError
    );
  },

  async getRecentIncidents(limitCount = 10) {
    ensureFirebase();
    const snapshot = await getDocs(query(collection(db, 'incidents'), limit(limitCount)));
    return sortByDateDesc(snapshot.docs.map((document) => ({ id: document.id, ...document.data() })));
  },
};