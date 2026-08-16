import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import {
  saveStoryToFirebase,
  subscribeToFirebaseStory,
  syncFirebaseWithInitialData,
} from "./firebase";

// User's actual images extracted from localhost
import userUsPhoto from "@/assets/user-images/usPhoto.jpg";
import userSupportPhoto from "@/assets/user-images/supportPhoto.jpg";
import userStrengthPhoto from "@/assets/user-images/strengthPhoto.jpg";
import userHugPhoto from "@/assets/user-images/hugPhoto.jpg";
import memoryUs from "@/assets/user-images/memory-ochb1lpr.jpg";
import memoryFav from "@/assets/user-images/memory-ragryr2l.jpg";
import memoryRage from "@/assets/user-images/memory-9au875si.jpg";
import memoryRealisation from "@/assets/user-images/memory-oi6bhc68.jpg";
import memoryStrength from "@/assets/user-images/memory-6zcdxtz7.jpg";
import memoryGift from "@/assets/user-images/memory-mksuv9ik.jpg";

export type Memory = {
  id: string;
  title: string;
  date: string;
  description: string;
  chapter: string;
  mediaUrl?: string;
  mediaType?: "image" | "video";
};

export type BrotherResponse = {
  id: string;
  message: string;
  mediaUrl?: string;
  mediaType?: "image" | "video" | "audio";
  reaction?: string;
  signature: string;
  date?: string;
};

export type Story = {
  brotherName: string;
  sisterName: string;
  sisterSignatureName: string;
  brotherPhoto: string;
  sisterPhoto: string;
  homePhoto: string;
  usPhoto: string;
  supportPhoto: string;
  strengthPhoto: string;
  hugPhoto: string;
  sweetsPhoto: string;
  unsaidHeading: string;
  unsaidBody: string;
  unsaidQuotes: string[];
  letterTitle: string;
  letterBody: string;
  letterSignature: string;
  wishes: string[];
  memories: Memory[];
  response: BrotherResponse;
  responses: BrotherResponse[];
};

export const CHAPTERS = [
  "Chapter 01 — When We Were Little",
  "Chapter 02 — Our Funniest Memories",
  "Chapter 03 — Our Biggest Fights",
  "Chapter 04 — Growing Up",
  "Chapter 05 — The Moments You Were There",
  "Chapter 06 — Today",
];

/* ─── User's actual memories from localhost ─── */
export const DEFAULT_MEMORIES: Memory[] = [
  {
    id: "ochb1lpr",
    title: "Us",
    date: "",
    description:
      "We used to fight when our parents are home but, used to behave when they are not home!\n",
    chapter: "Chapter 01 — When We Were Little",
    mediaUrl: memoryUs,
    mediaType: "image",
  },
  {
    id: "ragryr2l",
    title: "Fav",
    date: "",
    description:
      "Come there are many but, my fav one is you get scolding from NannaGaru because of me!!",
    chapter: "Chapter 02 — Our Funniest Memories",
    mediaUrl: memoryFav,
    mediaType: "image",
  },
  {
    id: "9au875si",
    title: "Rage",
    date: "",
    description:
      "Recently when you slapped on my cheek and I slammed your face to fridge!!!!",
    chapter: "Chapter 03 — Our Biggest Fights",
    mediaUrl: memoryRage,
    mediaType: "image",
  },
  {
    id: "oi6bhc68",
    title: "Realisation",
    date: "",
    description:
      "Growing up made me realise that you're the person that matters most after our parents and somewhere Apart from fights and all, You became Home!",
    chapter: "Chapter 04 — Growing Up",
    mediaUrl: memoryRealisation,
    mediaType: "image",
  },
  {
    id: "6zcdxtz7",
    title: "Strength",
    date: "",
    description:
      "When I tell my pain, you don't judge but understand and that is when I completely realised that I could share any pain with YOU \n",
    chapter: "Chapter 05 — The Moments You Were There",
    mediaUrl: memoryStrength,
    mediaType: "image",
  },
  {
    id: "mksuv9ik",
    title: "A gift from PARENTS",
    date: "",
    description:
      "As Nannagaru always say prapancham motham miku against ga unna miru okallaki okallu toduga undali, that is completely true cause at the end of the world we both are the ones who could go against everything for our family! we completely are dependable on our parents now but there will be a day where we can provide everything for our parents and keep them to rest and ask them to not worry about anything because we are capable of achieving anything now!",
    chapter: "Chapter 06 — Today",
    mediaUrl: memoryGift,
    mediaType: "image",
  },
];

/* ─── User's actual response from localhost ─── */
export const DEFAULT_RESPONSES: BrotherResponse[] = [
  {
    id: "resp-1",
    message:
      "Thank you for being the best sister in the world. I might not say it every day, but I am truly blessed to have you.",
    reaction: "❤️",
    signature: "Your Brother",
    date: "Today",
  },
];

/* ─── User's actual story data from localhost ─── */
export const DEFAULT_STORY: Story = {
  brotherName: "ANNA",
  sisterName: "CHELLI",
  sisterSignatureName: "Chelli",
  brotherPhoto: "",
  sisterPhoto: "",
  homePhoto: "",
  usPhoto: userUsPhoto,
  supportPhoto: userSupportPhoto,
  strengthPhoto: userStrengthPhoto,
  hugPhoto: userHugPhoto,
  sweetsPhoto: "",
  unsaidHeading: "Things I Don't Always Say.",
  unsaidBody:
    "I don't say it often. Maybe because we grew up teasing instead of talking. But somewhere between all the fights and the stolen chargers, you became the person I trust the most. I hope you know that, even on the days I refuse to admit it.",
  unsaidQuotes: [
    "I notice everything you do for this family.",
    "I pray for you more than I ever tell you.",
    "I am proud of you in ways I never say out loud.",
  ],
  letterTitle: "A Letter I Should Probably Say More Often.",
  letterBody:
    "I still remember fighting with you over the smallest, most ridiculous things. I still do. But somewhere along the way, you quietly became my safest place.\n\nThank you for showing up. For the arguments and the apologies. For pretending not to listen, and then remembering every single word.\n\nWherever life takes you, I hope it is gentle with you. And I hope you always know there is someone here, praying for you quietly.",
  letterSignature: "With all my love,\nYour Sister.",
  wishes: [
    "May you always have the courage to chase what you want.",
    "May life be gentle with your heart.",
    "May every dream you carry find its way to you.",
    "May you always have reasons to smile.",
    "May you stay healthy, happy and surrounded by people who truly love you.",
    "And whenever life feels difficult, remember — you never have to face it alone.",
  ],
  memories: DEFAULT_MEMORIES,
  response: DEFAULT_RESPONSES[0]!,
  responses: DEFAULT_RESPONSES,
};

const KEY = "rakhi-luxury-gift-v1";

let state: Story = DEFAULT_STORY;
let loaded = false;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage unavailable */
  }
}

export function sanitizeLetterBody(body: string): string {
  if (!body) return "";
  // Strip any leading "Dear Brother,", "Dear Bhaiya,", "Dear Anna,", "Dear Brother", etc.
  return body
    .replace(/^Dear\s+(Brother|Bhaiya|Anna|Sister)[,!]?\s*\n*/i, "")
    .trim();
}

export function loadStory() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;

  // 1. Instant load from localStorage (fast cache)
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<Story>;
      const loadedMemories =
        parsed.memories && parsed.memories.length > 0 ? parsed.memories : DEFAULT_MEMORIES;
      const loadedResponses: BrotherResponse[] =
        parsed.responses && parsed.responses.length > 0
          ? parsed.responses
          : parsed.response &&
              (parsed.response.message || parsed.response.mediaUrl || parsed.response.signature)
            ? [{ ...parsed.response, id: parsed.response.id || "resp-legacy-1" }]
            : DEFAULT_RESPONSES;

      state = {
        ...DEFAULT_STORY,
        ...parsed,
        memories: loadedMemories,
        responses: loadedResponses,
        response: loadedResponses[0] || DEFAULT_RESPONSES[0]!,
        letterBody: sanitizeLetterBody(parsed.letterBody || DEFAULT_STORY.letterBody),
        sisterSignatureName: parsed.sisterSignatureName || DEFAULT_STORY.sisterSignatureName,
      };
    }
  } catch {
    /* ignore malformed data */
  }
  emit();

  // 2. Sync with Firebase: seed if empty, load if exists
  syncFirebaseWithInitialData(state).then((synced) => {
    state = synced;
    persist();
    emit();

    // 3. Real-time listener for live updates
    subscribeToFirebaseStory((remote) => {
      state = {
        ...state,
        ...remote,
        memories:
          remote.memories && remote.memories.length > 0
            ? remote.memories
            : state.memories,
        responses:
          remote.responses && remote.responses.length > 0
            ? remote.responses
            : state.responses,
      };
      persist();
      emit();
    });
  });
}

export function updateStory(patch: Partial<Story>) {
  state = { ...state, ...patch };
  persist();
  emit();
  saveStoryToFirebase(state);
}

export function resetStory() {
  state = DEFAULT_STORY;
  persist();
  emit();
  saveStoryToFirebase(state);
}

/* ─── CMS Helper Actions ─── */
export function addMemory(memory: Memory) {
  const newMemories = [memory, ...state.memories];
  updateStory({ memories: newMemories });
}

export function updateMemory(id: string, memoryPatch: Partial<Memory>) {
  const newMemories = state.memories.map((m) =>
    m.id === id ? { ...m, ...memoryPatch } : m
  );
  updateStory({ memories: newMemories });
}

export function deleteMemory(id: string) {
  const newMemories = state.memories.filter((m) => m.id !== id);
  updateStory({ memories: newMemories });
}

export function reorderMemories(newMemories: Memory[]) {
  updateStory({ memories: newMemories });
}

export function addResponse(resp: BrotherResponse) {
  const newResponses = [resp, ...state.responses];
  updateStory({ responses: newResponses, response: newResponses[0] || state.response });
}

export function updateResponseItem(id: string, respPatch: Partial<BrotherResponse>) {
  const newResponses = state.responses.map((r) =>
    r.id === id ? { ...r, ...respPatch } : r
  );
  updateStory({ responses: newResponses, response: newResponses[0] || state.response });
}

export function deleteResponseItem(id: string) {
  const newResponses = state.responses.filter((r) => r.id !== id);
  updateStory({ responses: newResponses, response: newResponses[0] || state.response });
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

const getSnapshot = () => state;
const getServerSnapshot = () => DEFAULT_STORY;

export function useStory() {
  useEffect(() => {
    loadStory();
  }, []);
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/* --- edit mode --- */
let editing = false;
const editListeners = new Set<() => void>();
function subEdit(l: () => void) {
  editListeners.add(l);
  return () => editListeners.delete(l);
}
export function setEditing(v: boolean) {
  editing = v;
  editListeners.forEach((l) => l());
}
export function useEditMode() {
  const value = useSyncExternalStore(
    subEdit,
    () => editing,
    () => false,
  );
  const toggle = useCallback(() => setEditing(!editing), []);
  return { editing: value, toggle };
}

export function useHydrated() {
  const [h, setH] = useState(false);
  useEffect(() => setH(true), []);
  return h;
}

import { uploadToCloudinary } from "./cloudinary";

export function fileToDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export { uploadToCloudinary, uploadToCloudinary as uploadMedia };

export const uid = () => Math.random().toString(36).slice(2, 10);
