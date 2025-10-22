import { clsx, type ClassValue } from "clsx";
import html2pdf from "html2pdf.js";
import { twMerge } from "tailwind-merge";
import type { IContact, IProject } from "../types";

export const INDEX_SHIFT = 1;

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export const DEFAULT_PROJECT: IProject = {
    id: "",
    projectName: "",
    projectDuration: "",
    responsibility: "",
};

export const DEFAULT_CONTACT: IContact = {
    id: "",
    resource: "",
    contact: "",
};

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

    const rect = element.getBoundingClientRect();
    const options = {
        filename: "page.pdf",
        image: { type: "jpeg" as const, quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: {
            unit: "px" as const,
            format: [rect.width, rect.height] as [number, number],
            orientation: "portrait" as const,
        },
    };

    // const options = {
    //     filename: "resume.pdf",
    //     image: { type: "jpeg" as const, quality: 0.98 },
    //     html2canvas: { scale: 2, useCORS: true },
    //     jsPDF: {
    //         unit: "in",
    //         format: "a4" as const,
    //         orientation: "portrait" as const,
    //     },
    // };

    html2pdf()
        .set(options)
        .from(element)
        .save()
        .finally(() => {
            restoreOriginalColors();
        });
};

export const getCroppedImg = (
    imageSrc: string,
    pixelCrop: { x: number; y: number; width: number; height: number }
): Promise<string> => {
    const image = new Image();
    image.src = imageSrc;
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    if (!ctx) throw new Error("No 2D context");

    return new Promise((resolve) => {
        image.onload = () => {
            canvas.width = pixelCrop.width;
            canvas.height = pixelCrop.height;
            ctx.drawImage(
                image,
                pixelCrop.x,
                pixelCrop.y,
                pixelCrop.width,
                pixelCrop.height,
                0,
                0,
                pixelCrop.width,
                pixelCrop.height
            );
            resolve(canvas.toDataURL("image/jpeg"));
        };
    });
};
