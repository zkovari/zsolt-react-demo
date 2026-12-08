import { addDoc, collection, deleteDoc, doc, getDocs, query, serverTimestamp, updateDoc, where } from 'firebase/firestore';

import { db } from '../../config/firebase';

export async function getUserDocuments(userId) {
    const q = query(collection(db, 'documents'), where('ownerId', '==', userId))

    const snapshot = await getDocs(q)

    return snapshot.docs.map((document) => ({
        id: document.id,
        title: document.data().title,
        description: document.data().description,
    }));
}

export async function createDocument(userId, title = 'Untitled document') {
    const documentRef = await addDoc(collection(db, 'documents'), {
        ownerId: userId,
        title: title,
        description: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
    });

    return {
        id: documentRef.id,
        title: title,
        description: ''
    };
}

export async function updateDocument(documentId, title) {
    const documentRef = doc(db, 'documents', documentId);

    await updateDoc(documentRef, {
        title: title,
        updatedAt: serverTimestamp(),
    });
}

// TODO move to a Firebase Function to assure all subcollections are deleted
export async function deleteDocument(documentId) {
    const documentRef = doc(db, 'documents', documentId);
    await deleteDoc(documentRef);
}