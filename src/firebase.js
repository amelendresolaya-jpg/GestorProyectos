import { initializeApp} from 'firebase/app';
import { getAuth} from 'firebase/auth';
import { getFirestore} from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCfIOEPwzGfkmHWM0a4i974NUOlwC7yGgg",
  authDomain: "gestionproyecto-3bba8.firebaseapp.com",
  projectId: "gestionproyecto-3bba8",
  storageBucket: "gestionproyecto-3bba8.firebasestorage.app",
  messagingSenderId: "422748094240",
  appId: "1:422748094240:web:83966b1f49b9effd512145",
  measurementId: "G-B6D6TXR96T"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
///const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);