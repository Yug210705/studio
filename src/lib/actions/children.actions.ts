'use server';

import { revalidatePath } from 'next/cache';
import { auth, db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp, getDocs, query, where } from 'firebase/firestore';
import { ChildSchema } from '../definitions';
import { z } from 'zod';
import { headers, cookies } from 'next/headers';
import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getAuth as getAdminAuth } from 'firebase-admin/auth';

// This is a temporary setup for server-side auth verification in a hackathon context.
// In production, use a more secure key management system.
const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT_KEY
  ? JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY)
  : null;

const adminApp = !getApps().some(app => app.name === 'admin') && serviceAccount
  ? initializeApp({ credential: cert(serviceAccount) }, 'admin')
  : null;

const adminAuth = adminApp ? getAdminAuth(adminApp) : null;

async function getUserIdFromServer(): Promise<string | null> {
  const sessionCookie = cookies().get('firebase-session')?.value;
  if (sessionCookie && adminAuth) {
    try {
      const decodedToken = await adminAuth.verifyIdToken(sessionCookie);
      return decodedToken.uid;
    } catch (error) {
      console.error('Error verifying token from cookie:', error);
      // Token is invalid, maybe expired. Fall through to other methods or return null.
    }
  }

  const authorization = headers().get('Authorization');
  if (authorization?.startsWith('Bearer ')) {
    const idToken = authorization.split('Bearer ')[1];
    if (adminAuth) {
      try {
        const decodedToken = await adminAuth.verifyIdToken(idToken);
        return decodedToken.uid;
      } catch (error) {
        console.error('Error verifying token from header:', error);
        return null;
      }
    }
  }
  
  return null;
}


const CreateChildSchema = ChildSchema.pick({ name: true, avatarUrl: true });

export async function createChild(values: z.infer<typeof CreateChildSchema>) {
  const teacherId = await getUserIdFromServer();

  if (!teacherId) {
    return { error: 'Authentication required. Please sign in again.' };
  }

  try {
    const validatedData = CreateChildSchema.parse(values);
    
    await addDoc(collection(db, 'children'), {
      ...validatedData,
      teacherId,
      createdAt: serverTimestamp(),
    });

    revalidatePath('/dashboard');
    return { success: true };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { error: error.errors.map((e) => e.message).join(', ') };
    }
    console.error('Error creating child:', error);
    return { error: 'An unexpected error occurred while creating the child profile.' };
  }
}

export async function getChildrenForTeacher() {
  const teacherId = await getUserIdFromServer();
  
  if (!teacherId) {
    // This can happen on server render before client auth is initialized.
    // The dashboard will show a loading state or an empty state.
    return [];
  }

  try {
    const q = query(collection(db, 'children'), where('teacherId', '==', teacherId));
    const querySnapshot = await getDocs(q);
    
    const children = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));

    return children as any[];
  } catch (error) {
    console.error("Error fetching children:", error);
    return [];
  }
}
