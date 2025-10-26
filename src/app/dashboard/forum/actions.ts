
"use server";

import { initializeFirebase } from "@/firebase";
import { addDoc, collection, doc, increment, serverTimestamp, updateDoc } from "firebase/firestore";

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

type CreateReplyInput = {
    postId: string;
    content: string;
    authorId: string;
    authorName: string;
};

export async function createReply(input: CreateReplyInput): Promise<{ success: boolean }> {
    try {
        const { firestore } = initializeFirebase();
        const postRef = doc(firestore, "forumPosts", input.postId);
        const repliesRef = collection(postRef, "replies");

        await addDoc(repliesRef, {
            content: input.content,
            authorId: input.authorId,
            authorName: input.authorName,
            createdAt: serverTimestamp(),
        });

        // Atomically increment the reply count on the post
        await updateDoc(postRef, {
            replyCount: increment(1)
        });

        return { success: true };
    } catch (error) {
        console.error("Error creating reply:", error);
        return { success: false };
    }
}
