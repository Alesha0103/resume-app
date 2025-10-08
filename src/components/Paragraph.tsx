import type { FC } from "react";
import { useThemeColor } from "../hooks/useThemeColor";
import { Divider } from "./Divider";
import { cn } from "../utils";

interface Props {
    title: string;
    description: string;
    sectionClassName?: string;
    isDivider?: boolean;
}

export const Paragraph: FC<Props> = ({
    title,
    description,
    sectionClassName,
    isDivider,
}) => {
    const { titleColor } = useThemeColor();

    return (
        <section className={cn("bg-white pl-20 pr-10 py-4", sectionClassName)}>
            <div className="flex gap-x-10">
                <h3
                    className="font-semibold flex-1/8 text-left text-[var(--title-color)]"
                    style={
                        { "--title-color": titleColor } as React.CSSProperties
                    }
                >
                    {title}
                </h3>
                <div className="font-medium flex-7/8">{description}</div>
            </div>
            {isDivider && <Divider />}
        </section>
    );
};
