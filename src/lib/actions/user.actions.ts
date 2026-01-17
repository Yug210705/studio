'use server';

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  GoogleAuthProvider,
  signInWithPopup,
  signInAnonymously,
} from 'firebase/auth';
import { auth, db } from '@/lib/firebase';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { cookies } from 'next/headers';
import { z } from 'zod';

const SignUpSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  password: z.string().min(6),
});

const SignInSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

async function setSessionCookie(idToken: string) {
    const expiresIn = 60 * 60 * 24 * 5 * 1000; // 5 days
    cookies().set('firebase-session', idToken, {
        maxAge: expiresIn,
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        path: '/',
        sameSite: 'lax',
    });
}

export async function signUpWithEmail(values: z.infer<typeof SignUpSchema>) {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, values.email, values.password);
    const user = userCredential.user;

    // Create user profile in Firestore
    await setDoc(doc(db, 'teachers', user.uid), {
      name: values.name,
      email: values.email,
    });

    const idToken = await user.getIdToken();
    await setSessionCookie(idToken);
    
    return { user };
  } catch (error: any) {
    return { error: error.message };
  }
}

export async function signInWithEmail(values: z.infer<typeof SignInSchema>) {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, values.email, values.password);
    const user = userCredential.user;

    const idToken = await user.getIdToken();
    await setSessionCookie(idToken);

    return { user };
  } catch (error: any) {
    return { error: error.message };
  }
}

export async function signInWithGoogle() {
  try {
    const provider = new GoogleAuthProvider();
    const userCredential = await signInWithPopup(auth, provider);
    const user = userCredential.user;

    const userDocRef = doc(db, 'teachers', user.uid);
    const userDoc = await getDoc(userDocRef);
    if (!userDoc.exists()) {
      await setDoc(doc(db, 'teachers', user.uid), {
        name: user.displayName,
        email: user.email,
      });
    }

    const idToken = await user.getIdToken();
    await setSessionCookie(idToken);
    
    return { user };
  } catch (error: any) {
    if (error.code === 'auth/popup-closed-by-user') {
      return { error: 'The sign-in process was cancelled.' };
    }
    return { error: error.message };
  }
}

export async function signInAsGuest() {
  try {
    const userCredential = await signInAnonymously(auth);
    const user = userCredential.user;

    await setDoc(doc(db, 'teachers', user.uid), {
      name: 'Guest User',
    }, { merge: true });

    const idToken = await user.getIdToken();
    await setSessionCookie(idToken);
    
    return { user };
  } catch (error: any) {
    return { error: error.message };
  }
}


export async function signOut() {
  try {
    await firebaseSignOut(auth);
    cookies().delete('firebase-session');
    return { success: true };
  } catch (error: any) {
    return { error: error.message };
  }
}
