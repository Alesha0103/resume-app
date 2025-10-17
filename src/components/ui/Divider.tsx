import { useGeneralStore } from "../../store/general";

export const Divider = () => {
    const { themeColor } = useGeneralStore();
    return (
        <div
            className="relative w-full pt-4 pb-3"
            style={{ "--theme-color": themeColor } as React.CSSProperties}
        >
            <div className="absolute top-1/2 left-0 w-full h-[2px] bg-[var(--theme-color)] -translate-y-1/2" />
        </div>
    );
};
