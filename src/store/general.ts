import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { IResumeData } from "../types";
import { data } from "../utils/data";
import type { ParagraphId } from "../enums";

interface State {
    themeColor: string;
    data: IResumeData;
    setThemeColor: (themeColor: string) => void;
    setName: (name: string) => void;
    setJobTitle: (jobTitle: string) => void;
    setClarification: (clarification: string) => void;
    setUserPhoto: (photo: string) => void;
    setParagraphTitle: ({
        id,
        title,
    }: {
        id: ParagraphId;
        title: string;
    }) => void;
}

export const useGeneralStore = create<State>()(
    persist(
        (set) => ({
            data,
            themeColor: "#1F4E79",

            setThemeColor: (themeColor: string) => {
                set({ themeColor });
            },
            setName: (name: string) => {
                set((state) => ({
                    data: {
                        ...state.data,
                        header: { ...state.data.header, name },
                    },
                }));
            },
            setJobTitle: (jobTitle: string) => {
                set((state) => ({
                    data: {
                        ...state.data,
                        header: { ...state.data.header, jobTitle },
                    },
                }));
            },
            setClarification: (clarification: string) => {
                set((state) => ({
                    data: {
                        ...state.data,
                        header: { ...state.data.header, clarification },
                    },
                }));
            },
            setUserPhoto: (photo: string) => {
                set((state) => ({
                    data: {
                        ...state.data,
                        header: { ...state.data.header, userPhoto: photo },
                    },
                }));
            },
            setParagraphTitle: ({
                id,
                title,
            }: {
                id: ParagraphId;
                title: string;
            }) => {
                set((state) => ({
                    data: {
                        ...state.data,
                        paragraphs: state.data.paragraphs.map((paragraph) =>
                            paragraph.id === id
                                ? { ...paragraph, title }
                                : paragraph
                        ),
                    },
                }));
            },
        }),
        {
            name: "resume",
            partialize: (state) => ({
                data: state.data,
                themeColor: state.themeColor,
            }),
        }
    )
);
