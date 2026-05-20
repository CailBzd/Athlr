"use client";

import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  OAuthProvider,
  signOut,
  sendPasswordResetEmail,
  sendEmailVerification,
  onAuthStateChanged,
  type User as FirebaseUser,
  type Auth,
} from "firebase/auth";
import { firebaseApp } from "./client";

let _auth: Auth | null = null;

export function getFirebaseAuth(): Auth {
  if (!_auth) {
    const hasRealKey =
      Boolean(process.env.NEXT_PUBLIC_FIREBASE_API_KEY) &&
      process.env.NEXT_PUBLIC_FIREBASE_API_KEY !== "placeholder";
    if (!hasRealKey) {
      // Return a no-op stub in dev without credentials
      return { currentUser: null } as unknown as Auth;
    }
    _auth = getAuth(firebaseApp);
  }
  return _auth;
}

export async function signInWithEmail(email: string, password: string) {
  return signInWithEmailAndPassword(getFirebaseAuth(), email, password);
}

export async function signUpWithEmail(email: string, password: string) {
  return createUserWithEmailAndPassword(getFirebaseAuth(), email, password);
}

export async function signInWithGoogle() {
  const provider = new GoogleAuthProvider();
  provider.addScope("profile");
  provider.addScope("email");
  return signInWithPopup(getFirebaseAuth(), provider);
}

export async function signInWithApple() {
  const provider = new OAuthProvider("apple.com");
  provider.addScope("email");
  provider.addScope("name");
  return signInWithPopup(getFirebaseAuth(), provider);
}

export async function signOutUser() {
  return signOut(getFirebaseAuth());
}

export async function resetPassword(email: string) {
  return sendPasswordResetEmail(getFirebaseAuth(), email);
}

export function onAuthChange(callback: (user: FirebaseUser | null) => void) {
  return onAuthStateChanged(getFirebaseAuth(), callback);
}

export async function sendVerificationEmail(user: FirebaseUser): Promise<void> {
  const continueUrl = `${process.env.NEXT_PUBLIC_APP_URL}/onboarding`;
  await sendEmailVerification(user, { url: continueUrl });
}

export async function getIdToken(): Promise<string | null> {
  const user = getFirebaseAuth().currentUser;
  if (!user) return null;
  return user.getIdToken();
}

/** Attend que Firebase ait résolu l'état d'auth (nécessaire au premier chargement). */
export async function waitForCurrentUser(): Promise<FirebaseUser | null> {
  const auth = getFirebaseAuth();
  if (auth.currentUser !== undefined) return auth.currentUser;
  return new Promise((resolve) => {
    const unsub = onAuthStateChanged(auth, (user) => {
      unsub();
      resolve(user);
    });
  });
}
