import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBSlZ2npSb4zua646o4WfnhiBPBJaiZwos",
  authDomain: "bursary-finder.firebaseapp.com",
  projectId: "bursary-finder",
  storageBucket: "bursary-finder.firebasestorage.app",
  messagingSenderId: "87076874508",
  appId: "1:87076874508:web:887e538039a48eeb410129",
  measurementId: "G-360J5L47DE"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);