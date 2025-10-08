import { useThemeColor } from "../hooks/useThemeColor";

export const Divider = () => {
    const { themeColor } = useThemeColor();
    return (
        <div
            className="w-full pt-4 border-b-2 border-[var(--theme-color)]"
            style={{ "--theme-color": themeColor } as React.CSSProperties}
        />
    );
};
