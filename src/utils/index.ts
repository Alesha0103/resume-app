import { clsx, type ClassValue } from "clsx";
import html2pdf from "html2pdf.js";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export const handleDownloadPdf = () => {
    const element = document.getElementById("pdf-content");
    if (!element) return;

    const originalStyles = new Map<HTMLElement, string>();

    const replaceUnsupportedColors = (el: HTMLElement) => {
        const computed = getComputedStyle(el);
        const colorProps = [
            "color",
            "backgroundColor",
            "borderColor",
            "outlineColor",
        ];

        let changed = false;
        const inlineBackup = el.getAttribute("style") || "";

        colorProps.forEach((prop) => {
            const value = (computed as any)[prop];
            if (typeof value === "string" && value.startsWith("oklch(")) {
                el.style.setProperty(prop, "#ffffff");
                changed = true;
            }
        });

        if (changed) {
            originalStyles.set(el, inlineBackup);
        }

        Array.from(el.children).forEach((child) => {
            if (child instanceof HTMLElement) replaceUnsupportedColors(child);
        });
    };

    const restoreOriginalColors = () => {
        for (const [el, style] of originalStyles.entries()) {
            el.setAttribute("style", style);
        }
    };

    replaceUnsupportedColors(element);

    const options = {
        filename: "resume.pdf",
        image: { type: "jpeg" as const, quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: {
            unit: "in",
            format: "a4" as const,
            orientation: "portrait" as const,
        },
    };

    html2pdf()
        .set(options)
        .from(element)
        .save()
        .finally(() => {
            restoreOriginalColors();
        });
};
