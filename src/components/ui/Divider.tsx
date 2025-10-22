import { useGeneralStore } from "../../store/general";

export const Divider = () => {
    const { themeColor } = useGeneralStore();
    return (
        <div
            className="relative w-full h-[2px] bg-[var(--theme-color)]"
            style={{ "--theme-color": themeColor } as React.CSSProperties}
        />
    );
};
