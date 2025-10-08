import { useMemo } from "react";
import { useGeneralStore } from "../store/general";
import { ThemeColor } from "../enums";

export const useThemeColor = () => {
    const { theme } = useGeneralStore();
    console.log("theme", theme);

    return useMemo(() => {
        switch (theme) {
            case ThemeColor.BLUE:
                return {
                    themeColor: "#334896",
                    titleColor: "#04218f",
                };
            default:
                return {
                    themeColor: "#334896",
                    titleColor: "#04218f",
                };
        }
    }, [theme]);
};
