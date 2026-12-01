import {
    getAuth, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut
} from "firebase/auth";

import { firebaseApp } from "../../config/firebase";

export const auth = getAuth(firebaseApp);

export const register = (email, password) =>
    createUserWithEmailAndPassword(auth, email, password);
export const login = (email, password) =>
    signInWithEmailAndPassword(auth, email, password);
export const logout = () => signOut(auth);
export const subscribeToAuthChanges = (callback) =>
    onAuthStateChanged(auth, callback);


// ref: https://firebase.google.com/docs/auth/admin/errors
export function getAuthErrorMessage(error) {
    switch (error.code) {
        case 'auth/email-already-in-use':
            return 'The email address is already in use. Try signing in instead.';

        case 'auth/weak-password':
            return 'The password should be at least 6 characters long.';

        case 'auth/too-many-requests':
            return 'Too many attempts. Please wait a while before trying again.';

        case 'auth/user-disabled':
            return 'The account was disabled by the administrators.'
        
        case 'auth/invalid-credential':
            return 'Incorrect email or password. Please check your credentials and try again.'

        default:
            return error.message;
    }
}