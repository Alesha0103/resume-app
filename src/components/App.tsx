import { useState } from "react";
import { Paragraph } from "./ui/Paragraph";
import { Sample } from "./ui/Sample";

import { useGeneralStore } from "../store/general";
import { cn, handleDownloadPdf } from "../utils";
import { Header } from "./header/Header";

// TODO: исправить PDF сохранение!!!

export const App = () => {
    const { data, themeColor, setThemeColor } = useGeneralStore();
    const [sample, setSample] = useState(false);

    const handleThemeColor = (color: string) => () => {
        setThemeColor(color);
    };

    return (
        <>
            <div
                className="absolute top-4 left-4 flex flex-col gap-y-4"
                style={{ "--theme-color": themeColor } as React.CSSProperties}
            >
                <button
                    type="button"
                    onClick={handleDownloadPdf}
                    className="px-4 py-2 w-3xs bg-blue-600 text-white rounded hover:bg-blue-700 cursor-pointer duration-300"
                >
                    Download PDF
                </button>
                <button
                    type="button"
                    onClick={() => setSample(!sample)}
                    className="px-4 py-2 w-3xs bg-yellow-500 text-white rounded hover:bg-yellow-600 cursor-pointer duration-300"
                >
                    {sample ? "Hide A4 template" : "Show A4 template"}
                </button>
                <div className="self-center items-center bg-[#6495ed] w-full rounded flex gap-x-2 px-4 py-2">
                    <h3 className="text-center mb-1 text-white">Theme color</h3>
                    <button
                        type="button"
                        className="bg-[#1F4E79] w-5 h-5 cursor-pointer rounded-full hover:opacity-50 transition-opacity duration-200"
                        onClick={handleThemeColor("#1F4E79")}
                    />
                    <button
                        type="button"
                        className="bg-[#7B1F1F] w-5 h-5 cursor-pointer rounded-full hover:opacity-50 transition-opacity duration-200"
                        onClick={handleThemeColor("#7B1F1F")}
                    />
                    <button
                        type="button"
                        className="bg-[#B38B1B] w-5 h-5 cursor-pointer rounded-full hover:opacity-50 transition-opacity duration-200"
                        onClick={handleThemeColor("#B38B1B")}
                    />
                    <button
                        type="button"
                        className="bg-[#1F7931] w-5 h-5 cursor-pointer rounded-full hover:opacity-50 transition-opacity duration-200"
                        onClick={handleThemeColor("#1F7931")}
                    />
                    <button
                        type="button"
                        className="bg-[#4B1F79] w-5 h-5 cursor-pointer rounded-full hover:opacity-50 transition-opacity duration-200"
                        onClick={handleThemeColor("#4B1F79")}
                    />
                </div>
            </div>

            <div
                id="pdf-content"
                className="a4-page pb-1 bg-[var(--theme-color)]"
                style={{ "--theme-color": themeColor } as React.CSSProperties}
            >
                <Header />
                <section className="bg-white ml-0.5 mr-0.5">
                    {data.paragraphs.map((p, idx) => {
                        return (
                            <Paragraph
                                key={p.id}
                                paragraph={p}
                                sectionClassName={cn(
                                    idx === 0 && "pt-9",
                                    idx === data.paragraphs.length - 1 &&
                                        "pb-10"
                                )}
                                isDivider={idx !== data.paragraphs.length - 1}
                            />
                        );
                    })}
                </section>
            </div>
            {sample && <Sample />}
        </>
    );
};
