import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCPguEoi2TuF-em2lEZvxhMM9is8MB_b-I",
  authDomain: "controle-de-retirada-e53aa.firebaseapp.com",
  databaseURL: "https://controle-de-retirada-e53aa-default-rtdb.firebaseio.com",
  projectId: "controle-de-retirada-e53aa",
  storageBucket: "controle-de-retirada-e53aa.firebasestorage.app",
  messagingSenderId: "890498730009",
  appId: "1:890498730009:web:52932cc21bb8b9cf634288",
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export { db };
