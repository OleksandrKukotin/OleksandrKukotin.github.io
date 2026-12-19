import { Injectable, signal } from '@angular/core';
import { initializeApp } from 'firebase/app';
import { Auth, getAuth, onAuthStateChanged, signInAnonymously } from 'firebase/auth';
import {
  Firestore,
  collection,
  deleteDoc,
  doc,
  getFirestore,
  onSnapshot,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import { firebaseConfig } from '../firebase.config';

// Shared gift reservations, stored in Firestore as reservations/{giftId} = { uid, createdAt }.
// Gifters are signed in anonymously, so only the browser that made a reservation can cancel it.
@Injectable({ providedIn: 'root' })
export class Reservations {
  readonly enabled = firebaseConfig.apiKey !== '';
  // Gift id → uid of the reserver.
  readonly byGift = signal<ReadonlyMap<string, string>>(new Map());
  readonly uid = signal<string | null>(null);

  private auth?: Auth;
  private db?: Firestore;

  constructor() {
    if (!this.enabled) return;
    const app = initializeApp(firebaseConfig);
    this.auth = getAuth(app);
    this.db = getFirestore(app);
    // Only picks up an existing sign-in; visitors are signed in when they first reserve something.
    onAuthStateChanged(this.auth, user => this.uid.set(user?.uid ?? null));
    onSnapshot(collection(this.db, 'reservations'), snapshot =>
      this.byGift.set(new Map(snapshot.docs.map(d => [d.id, d.get('uid') as string]))),
    );
  }

  async reserve(giftId: string): Promise<void> {
    const auth = this.auth!;
    await auth.authStateReady();
    const user = auth.currentUser ?? (await signInAnonymously(auth)).user;
    // The rules only allow creating, so this fails if someone else reserved the gift first.
    await setDoc(doc(this.db!, 'reservations', giftId), { uid: user.uid, createdAt: serverTimestamp() });
  }

  async cancel(giftId: string): Promise<void> {
    await deleteDoc(doc(this.db!, 'reservations', giftId));
  }
}
