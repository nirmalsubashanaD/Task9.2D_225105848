// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "", //remove beacuse of security
  authDomain: "addarticleimg.firebaseapp.com",
  projectId: "addarticleimg",
  storageBucket: "addarticleimg.firebasestorage.app",
  messagingSenderId: "658400417402",
  appId: "1:658400417402:web:260e947deac73a3d2a4dc3"
};
const app = initializeApp(firebaseConfig, "app2");

export const db = getFirestore(app);
export const storage = getStorage(app);
