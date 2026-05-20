import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  collection,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  getDocs,
  onSnapshot,
  serverTimestamp,
  increment,
  arrayUnion,
  arrayRemove,
  type DocumentData,
  type QueryConstraint,
  type DocumentSnapshot,
} from "firebase/firestore";
import { firebaseApp } from "./client";

export const db = getFirestore(firebaseApp);

// ─── Generic helpers ──────────────────────────────────────────────────────────

export function docWithId<T>(snapshot: DocumentSnapshot<DocumentData>): T & { id: string } {
  return { id: snapshot.id, ...snapshot.data() } as T & { id: string };
}

export async function getDocument<T>(path: string): Promise<(T & { id: string }) | null> {
  const snap = await getDoc(doc(db, path));
  if (!snap.exists()) return null;
  return docWithId<T>(snap);
}

export async function setDocument(path: string, data: DocumentData): Promise<void> {
  await setDoc(doc(db, path), { ...data, updatedAt: serverTimestamp() });
}

export async function updateDocument(path: string, data: Partial<DocumentData>): Promise<void> {
  await updateDoc(doc(db, path), { ...data, updatedAt: serverTimestamp() });
}

export async function deleteDocument(path: string): Promise<void> {
  await deleteDoc(doc(db, path));
}

export async function queryCollection<T>(
  collectionPath: string,
  constraints: QueryConstraint[]
): Promise<(T & { id: string })[]> {
  const q = query(collection(db, collectionPath), ...constraints);
  const snap = await getDocs(q);
  return snap.docs.map((d) => docWithId<T>(d));
}

// ─── Re-exports for convenience ───────────────────────────────────────────────
export {
  doc,
  collection,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  onSnapshot,
  serverTimestamp,
  increment,
  arrayUnion,
  arrayRemove,
  updateDoc,
  setDoc,
  getDoc,
  getDocs,
};
