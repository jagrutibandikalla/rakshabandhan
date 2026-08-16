import { initializeApp, getApps, getApp } from "firebase/app";
import { getDatabase, ref, get, set, onValue } from "firebase/database";
import type { Story } from "./story";

/* ─── Firebase configuration for project: rakhi-5611f ─── */
const firebaseConfig = {
  apiKey: "AIzaSyCm7TZsC1vrEoUEjZXVCYaePp61k1i9VoQ",
  authDomain: "rakhi-5611f.firebaseapp.com",
  databaseURL: "https://rakhi-5611f-default-rtdb.firebaseio.com/",
  projectId: "rakhi-5611f",
  storageBucket: "rakhi-5611f.firebasestorage.app",
  messagingSenderId: "747338261836",
  appId: "1:747338261836:web:f88da6db26fdeef67c1be9",
};

/* Initialize Firebase app only once */
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const db = getDatabase(app);

/*
 * Realtime Database structure:
 * /rakhi-stories/master-gift/
 *   ├── brotherName, sisterName, ...
 *   ├── memories/
 *   │   ├── 0/ { id, title, description, date, chapter, mediaUrl, mediaType }
 *   │   └── ...
 *   ├── responses/
 *   │   ├── 0/ { id, message, signature, ... }
 *   │   └── ...
 *   └── ... (letterBody, wishes, unsaidQuotes, etc.)
 */
const STORY_PATH = "rakhi-stories/master-gift";
const storyRef = ref(db, STORY_PATH);

/**
 * Seed Firebase Realtime Database with initial data if the path is currently null.
 * If data already exists, return the remote data merged with local defaults.
 * This ensures no data duplication — seed runs only on the very first load.
 */
export async function syncFirebaseWithInitialData(
  localState: Story,
): Promise<Story> {
  try {
    const snapshot = await get(storyRef);
    if (!snapshot.exists()) {
      // Database is null/empty → seed with current localhost data
      await set(storyRef, JSON.parse(JSON.stringify(localState)));
      return localState;
    }
    // Database already has data → merge remote with local defaults for safety
    const remote = snapshot.val() as Partial<Story>;
    // RTDB stores arrays as objects with numeric keys; normalize back to arrays
    const memories = normalizeArray(remote.memories) ?? localState.memories;
    const responses = normalizeArray(remote.responses) ?? localState.responses;
    return {
      ...localState,
      ...remote,
      memories: memories.length > 0 ? memories : localState.memories,
      responses: responses.length > 0 ? responses : localState.responses,
      unsaidQuotes: normalizeArray(remote.unsaidQuotes) ?? localState.unsaidQuotes,
      wishes: normalizeArray(remote.wishes) ?? localState.wishes,
    };
  } catch (err) {
    console.warn("[Firebase RTDB] sync fallback — using local data:", err);
    return localState;
  }
}

/**
 * Persist the full story state to Firebase Realtime Database.
 */
export async function saveStoryToFirebase(story: Story): Promise<void> {
  try {
    await set(storyRef, JSON.parse(JSON.stringify(story)));
  } catch (err) {
    console.warn("[Firebase RTDB] could not save:", err);
  }
}

/**
 * Subscribe to real-time updates from Firebase Realtime Database.
 * Returns an unsubscribe function.
 */
export function subscribeToFirebaseStory(
  onUpdate: (remote: Partial<Story>) => void,
): () => void {
  try {
    return onValue(
      storyRef,
      (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.val() as Partial<Story>;
          // Normalize arrays that RTDB may have converted to objects
          if (data.memories) data.memories = normalizeArray(data.memories) ?? [];
          if (data.responses) data.responses = normalizeArray(data.responses) ?? [];
          if (data.unsaidQuotes) data.unsaidQuotes = normalizeArray(data.unsaidQuotes) ?? [];
          if (data.wishes) data.wishes = normalizeArray(data.wishes) ?? [];
          onUpdate(data);
        }
      },
      (error) => {
        console.warn("[Firebase RTDB] real-time listener error:", error);
      },
    );
  } catch {
    return () => {};
  }
}

/**
 * RTDB can convert arrays to objects with numeric keys (e.g. {0: ..., 1: ...}).
 * This helper normalizes them back to proper JS arrays.
 */
function normalizeArray<T>(value: T[] | Record<string, T> | undefined | null): T[] | null {
  if (!value) return null;
  if (Array.isArray(value)) return value;
  if (typeof value === "object") return Object.values(value);
  return null;
}
