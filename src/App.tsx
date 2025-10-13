import { useState } from "react";
import { Header } from "./components/Header";
import { Paragraph } from "./components/Paragraph";
import { Sample } from "./components/Sample";

import { useGeneralStore } from "./store/general";
import { cn, handleDownloadPdf } from "./utils";

export const App = () => {
    const { data, themeColor } = useGeneralStore();
    const [sample, setSample] = useState(false);

    return (
        <>
            <div className="absolute top-4 left-4 flex flex-col gap-y-4">
                <button
                    onClick={handleDownloadPdf}
                    className="px-4 py-2 w-3xs bg-blue-600 text-white rounded hover:bg-blue-700 cursor-pointer duration-300"
                >
                    Download PDF
                </button>
                <button
                    onClick={() => setSample(!sample)}
                    className="px-4 py-2 w-3xs bg-yellow-500 text-white rounded hover:bg-yellow-600 cursor-pointer duration-300"
                >
                    {sample ? "Hide A4 template" : "Show A4 template"}
                </button>
            </div>

            <div
                id="pdf-content"
                className="a4-page pb-1 bg-[var(--theme-color)]"
                style={{ "--theme-color": themeColor } as React.CSSProperties}
            >
                <Header />
                <section className="bg-white ml-0.5 mr-0.5">
                    {/* <div className={cn("p-page py-10")}>
                        <div className="flex gap-x-2">
                            <h3
                                className="font-semibold flex-1/5 text-left text-xs text-[var(--theme-color)]"
                                style={
                                    {
                                        "--theme-color": themeColor,
                                    } as React.CSSProperties
                                }
                            >
                                {data.paragraphs[0].title}
                            </h3>
                            <div className="font-medium text-xs flex-4/5 whitespace-pre-line text-justify">
                                <TextArea
                                    // initialValue={data.paragraphs[0].description as string}
                                    initialValue=""
                                />
                            </div>
                        </div>
                    </div> */}

                    {data.paragraphs.map((p, idx) => {
                        return (
                            <Paragraph
                                key={p.id}
                                paragraph={p}
                                sectionClassName={cn(
                                    idx === 0 && "pt-10",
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
