import { Header } from "./components/Header";
import { Paragraph } from "./components/Paragraph";

import { useGeneralStore } from "./store/general";
import { cn, handleDownloadPdf } from "./utils";
import { data } from "./utils/data";

export const App = () => {
    const { themeColor } = useGeneralStore();

    return (
        <>
            <button
                onClick={handleDownloadPdf}
                className="absolute mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
                Скачать PDF
            </button>

            <div
                id="pdf-content"
                className="a4-page pb-1 mx-auto bg-[var(--theme-color)]"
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
        </>
    );
};
