import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBdRWKOQgFzpr1wrU8IRLej2A6I_lz2AL0",
  authDomain: "cee-prep-ec240.firebaseapp.com",
  projectId: "cee-prep-ec240",
  storageBucket: "cee-prep-ec240.firebasestorage.app",
  messagingSenderId: "789492718698",
  appId: "1:789492718698:web:2deeaabda8045e1c35be13",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
