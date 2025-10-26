
"use server";

import { initializeFirebase } from "@/firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";

type CreatePostInput = {
    title: string;
    content: string;
    authorId: string;
    authorName: string;
    tags: string[];
}

export async function createPost(input: CreatePostInput): Promise<{ success: boolean; postId?: string }> {
    try {
        const { firestore } = initializeFirebase();
        
        const docRef = await addDoc(collection(firestore, "forumPosts"), {
            ...input,
            createdAt: serverTimestamp(),
            replyCount: 0,
            likes: 0,
        });

        return { success: true, postId: docRef.id };
    } catch (error) {
        console.error("Error creating post:", error);
        return { success: false };
    }
}
