import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { IContact, IExperience, IResumeData } from "../types";
import { data } from "../utils/data";
import { ParagraphId } from "../enums";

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
    setExperience: (exp: IExperience) => void;
    setEditedExperience: (exp: IExperience) => void;
    setDeleteExperience: (id: string) => void;
    setContacts: (contacts: IContact[]) => void;
    setParagraph: (id: ParagraphId, description: string) => void;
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
            setExperience: (newExperience: IExperience) => {
                set((state) => ({
                    data: {
                        ...state.data,
                        paragraphs: state.data.paragraphs.map(
                            (paragraph: any) =>
                                paragraph.id === ParagraphId.EXPERIENCE
                                    ? {
                                          ...paragraph,
                                          description: [
                                              ...paragraph.description,
                                              newExperience,
                                          ],
                                      }
                                    : paragraph
                        ),
                    },
                }));
            },
            setEditedExperience: (editedExp: IExperience) => {
                set((state) => ({
                    data: {
                        ...state.data,
                        paragraphs: state.data.paragraphs.map((paragraph) => {
                            if (paragraph.id !== ParagraphId.EXPERIENCE)
                                return paragraph;
                            if (Array.isArray(paragraph.description)) {
                                const description =
                                    paragraph.description as IExperience[];
                                return {
                                    ...paragraph,
                                    description: description.map((exp) =>
                                        exp.id === editedExp.id
                                            ? editedExp
                                            : exp
                                    ),
                                };
                            }

                            return paragraph;
                        }),
                    },
                }));
            },
            setDeleteExperience: (id: string) => {
                set((state) => ({
                    data: {
                        ...state.data,
                        paragraphs: state.data.paragraphs.map((paragraph) => {
                            if (paragraph.id !== ParagraphId.EXPERIENCE)
                                return paragraph;

                            if (Array.isArray(paragraph.description)) {
                                const description =
                                    paragraph.description as IExperience[];
                                return {
                                    ...paragraph,
                                    description: description.filter(
                                        (exp) => exp.id !== id
                                    ),
                                };
                            }

                            return paragraph;
                        }),
                    },
                }));
            },
            setContacts: (newContacts) => {
                set((state) => ({
                    data: {
                        ...state.data,
                        paragraphs: state.data.paragraphs.map((p) =>
                            p.id === ParagraphId.CONTACTS
                                ? { ...p, description: newContacts }
                                : p
                        ),
                    },
                }));
            },
            setParagraph: (id: ParagraphId, description: string) => {
                set((state) => ({
                    data: {
                        ...state.data,
                        paragraphs: state.data.paragraphs.map((paragraph) =>
                            paragraph.id === id
                                ? { ...paragraph, description }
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
