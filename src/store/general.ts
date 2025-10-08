import { create } from "zustand";
import { persist } from "zustand/middleware";
import { ThemeColor } from "../enums";

interface State {
    theme: ThemeColor;
    setThemeColor: (themeColor: ThemeColor) => void;
}

export const useGeneralStore = create<State>()(
    persist(
        (set) => ({
            theme: ThemeColor.BLUE,
            setThemeColor: (theme: ThemeColor) => {
                set({ theme });
            },
        }),
        {
            name: "resume",
            partialize: (state) => ({
                theme: state.theme,
            }),
        }
    )
);
