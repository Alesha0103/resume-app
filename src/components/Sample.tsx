import { ChevronsDown, ChevronsUp } from "lucide-react";
import { useEffect, useState } from "react";

const PAGE_HEIGHT_MM = 295;

export const Sample = () => {
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(1);
    const [visible, setVisible] = useState(false);

    const elementPDF = document.getElementById("pdf-content");

    useEffect(() => {
        if (elementPDF) {
            const heightPx = elementPDF.getBoundingClientRect().height;
            const dpi = 96;
            const heightMm = (heightPx * 25.4) / dpi;
            console.log(`Высота в мм: ${heightMm}`);
            setTotalPages(Math.ceil(heightMm / PAGE_HEIGHT_MM));
            setVisible(true);
        }
    }, [elementPDF]);

    const handlePrevPage = () => {
        if (page === 0) return;
        setPage((prev) => prev - 1);
    };
    const handleNextPage = () => {
        if (page === totalPages - 1) return;
        setPage((prev) => prev + 1);
    };

    return (
        <div
            className="transition-opacity duration-500 ease-in-out"
            style={{
                opacity: visible ? 1 : 0,
            }}
        >
            <div
                className="a4-page-pdf absolute left-1/2 top-0 -translate-x-1/2 bg-yellow-500/30 transition-transform duration-700 ease-in-out"
                style={{
                    transform: `translateY(${page * PAGE_HEIGHT_MM}mm)`,
                }}
            />
            <div className="absolute right-1/6 top-1/2 -translate-y-1/2 z-10 flex flex-col gap-y-6">
                <button
                    className="p-6 bg-yellow-500/40 rounded-full cursor-pointer hover:bg-yellow-500/50 duration-300"
                    onClick={handlePrevPage}
                >
                    <ChevronsUp className="text-white w-8 h-8" />
                </button>
                <button
                    className="p-6 bg-yellow-500/40 rounded-full cursor-pointer hover:bg-yellow-500/50 duration-300"
                    onClick={handleNextPage}
                >
                    <ChevronsDown className="text-white w-8 h-8" />
                </button>
            </div>
        </div>
    );
};
