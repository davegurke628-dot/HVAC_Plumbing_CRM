import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// import { getAuth, initializeAuth, getReactNativePersistence } from "firebase/auth";
// import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
    projectId: "hvac-crm-dave-2026",
    appId: "1:691783221453:android:64187487a0f965f3e5e984", // Use Android App Id for mobile if needed, or stick to a single project config
    storageBucket: "hvac-crm-dave-2026.firebasestorage.app",
    apiKey: "AIzaSyBlBybN47saEqyD-KFitMZ4vH-LPg25AKs",
    authDomain: "hvac-crm-dave-2026.firebaseapp.com",
    messagingSenderId: "691783221453",
    projectNumber: "691783221453",
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);

// For React Native, Auth requires persistence configuration, which we'll handle once async-storage is installed
// const auth = initializeAuth(app, {
//   persistence: getReactNativePersistence(ReactNativeAsyncStorage)
// });

export { app, db };
