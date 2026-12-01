import { initializeApp } from "firebase/app";


const firebaseConfig = {
    apiKey: "AIzaSyDHvLhdP3ByLrpWgPW6Fz2pHbsA1LFn8YI",
    authDomain: "zsoltdemodev.firebaseapp.com",
    databaseURL: "https://zsoltdemodev-default-rtdb.firebaseio.com",
    projectId: "zsoltdemodev",
    storageBucket: "zsoltdemodev.firebasestorage.app",
    messagingSenderId: "1088245657350",
    appId: "1:1088245657350:web:f6390dc7bca1bbff1b7887"
};

export const firebaseApp = initializeApp(firebaseConfig);
