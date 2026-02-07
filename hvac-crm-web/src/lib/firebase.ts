import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    projectId: "hvac-crm-dave-2026",
    appId: "1:691783221453:web:4d9552743dd3fe68e5e984",
    storageBucket: "hvac-crm-dave-2026.firebasestorage.app",
    apiKey: "AIzaSyBlBybN47saEqyD-KFitMZ4vH-LPg25AKs",
    authDomain: "hvac-crm-dave-2026.firebaseapp.com",
    messagingSenderId: "691783221453",
    measurementId: "G-R6SBN2WJ2W" // Optional
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { app, db, auth };
