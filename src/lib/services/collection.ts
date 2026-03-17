'use client';

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  serverTimestamp,
  type Firestore,
} from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import type { CharacterForgeCreationInput, CharacterForgeCreationOutput } from '@/ai/flows/character-forge-creation';
import type { PlotWeaverStructuringInput, PlotWeaverStructuringOutput } from '@/ai/flows/plot-weaver-structuring';
import type { WorldAnvilCreationInput, WorldAnvilCreationOutput } from '@/ai/flows/world-anvil-creation';
import type { ThematicRewriterInput, ThematicRewriterOutput } from '@/ai/flows/thematic-rewriter';
import type { StoryboardCanvasGenerationInput, StoryboardCanvasGenerationOutput } from '@/ai/flows/storyboard-canvas-generation';
import type { GenerateImageFromPromptOutput } from '@/ai/flows/text-to-image-generation';

type CharacterForgeContent = {
    sourceTool: 'CharacterForge';
    input: CharacterForgeCreationInput;
    output: CharacterForgeCreationOutput;
};

type PlotWeaverContent = {
    sourceTool: 'PlotWeaver';
    input: PlotWeaverStructuringInput;
    output: PlotWeaverStructuringOutput;
};

type WorldAnvilContent = {
    sourceTool: 'WorldAnvil';
    input: WorldAnvilCreationInput;
    output: WorldAnvilCreationOutput;
}

type ThematicRewriterContent = {
    sourceTool: 'ThematicRewriter';
    input: ThematicRewriterInput;
    output: ThematicRewriterOutput;
}

type StoryboardCanvasContent = {
    sourceTool: 'StoryboardCanvas';
    input: StoryboardCanvasGenerationInput;
    output: StoryboardCanvasGenerationOutput;
};

type BookCoverInput = {
    title: string;
    author?: string;
    stylePrompt: string;
}

type BookCoverContent = {
    sourceTool: 'BookCover';
    input: BookCoverInput;
    output: GenerateImageFromPromptOutput;
}

type GeneratedContent = 
    | CharacterForgeContent 
    | PlotWeaverContent 
    | WorldAnvilContent 
    | ThematicRewriterContent 
    | StoryboardCanvasContent 
    | BookCoverContent;

export function saveGeneratedContent(db: Firestore, userId: string, content: GeneratedContent) {
  const collectionRef = collection(db, 'users', userId, 'generatedContent');
  const dataToSave = {
    ...content,
    userId,
    createdAt: serverTimestamp(),
    isRecycled: false,
  };

  addDoc(collectionRef, dataToSave).catch(async (serverError) => {
    const permissionError = new FirestorePermissionError({
      path: collectionRef.path,
      operation: 'create',
      requestResourceData: dataToSave,
    });
    errorEmitter.emit('permission-error', permissionError);
  });
}

export function deleteGeneratedContent(db: Firestore, userId: string, contentId: string) {
    const docRef = doc(db, 'users', userId, 'generatedContent', contentId);

    deleteDoc(docRef).catch(async (serverError) => {
        const permissionError = new FirestorePermissionError({
            path: docRef.path,
            operation: 'delete',
        });
        errorEmitter.emit('permission-error', permissionError);
    });
}
