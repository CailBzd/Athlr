import { create } from "zustand";

type FeedFilter = "all" | "friends" | "clubs" | "local" | "events";
type Theme = "dark" | "light";

interface AppStore {
  feedFilter: FeedFilter;
  theme: Theme;
  isOnline: boolean;
  fcmToken: string | null;
  setFeedFilter: (filter: FeedFilter) => void;
  setTheme: (theme: Theme) => void;
  setIsOnline: (online: boolean) => void;
  setFcmToken: (token: string | null) => void;
}

export const useAppStore = create<AppStore>((set) => ({
  feedFilter: "all",
  theme: "dark",
  isOnline: true,
  fcmToken: null,
  setFeedFilter: (feedFilter) => set({ feedFilter }),
  setTheme: (theme) => set({ theme }),
  setIsOnline: (isOnline) => set({ isOnline }),
  setFcmToken: (fcmToken) => set({ fcmToken }),
}));
