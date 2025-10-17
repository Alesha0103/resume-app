import { useEffect, type RefObject } from "react";

export const useClickOutside = <T extends HTMLElement>(
    ref: RefObject<T | null>,
    active: boolean = true,
    onClickOutside: () => void
) => {
    useEffect(() => {
        if (!active) return;

        const handleClickOutside = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                onClickOutside();
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [ref, onClickOutside, active]);
};
