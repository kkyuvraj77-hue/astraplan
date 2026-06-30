import { initializeApp } from "firebase/app";
import { initializeFirestore } from "firebase/firestore";
import firebaseConfig from "./firebase-applet-config.json";

// Initialize Firebase with the correct config
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore with experimentalForceLongPolling enabled for restricted environments/iframes and custom databaseId
export const db = initializeFirestore(app, {
  experimentalForceLongPolling: true,
}, firebaseConfig.firestoreDatabaseId);
