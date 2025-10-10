import { useState } from "react";
import { Header } from "./components/Header";
import { Paragraph } from "./components/Paragraph";
import { Sample } from "./components/Sample";

import { useGeneralStore } from "./store/general";
import { cn, handleDownloadPdf } from "./utils";
import { data } from "./utils/data";

export const App = () => {
    const { themeColor } = useGeneralStore();
    const [sample, setSample] = useState(false);

    return (
        <>
            <div className="absolute top-4 left-4 flex flex-col gap-y-4">
                <button
                    onClick={handleDownloadPdf}
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 cursor-pointer duration-300"
                >
                    Download PDF
                </button>
                <button
                    onClick={() => setSample(!sample)}
                    className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 cursor-pointer duration-300"
                >
                    Show A4 size
                </button>
            </div>

            <div
                id="pdf-content"
                className="a4-page pb-1 bg-[var(--theme-color)]"
                style={{ "--theme-color": themeColor } as React.CSSProperties}
            >
                <Header header={data.header} />
                <section className="bg-white ml-0.5 mr-0.5">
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
