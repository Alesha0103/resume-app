import { create } from "zustand";
import { persist } from "zustand/middleware";

interface State {
    themeColor: string;
    setThemeColor: (themeColor: string) => void;
}

export const useGeneralStore = create<State>()(
    persist(
        (set) => ({
            themeColor: "#1F4E79",
            setThemeColor: (themeColor: string) => {
                set({ themeColor });
            },
        }),
        {
            name: "resume",
            partialize: (state) => ({
                themeColor: state.themeColor,
            }),
        }
    )
);
