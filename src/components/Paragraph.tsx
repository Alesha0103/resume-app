import type { FC } from "react";
import { Divider } from "./Divider";
import { cn } from "../utils";
import { useGeneralStore } from "../store/general";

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
    const { themeColor } = useGeneralStore();

    return (
        <section className={cn("bg-white p-page", sectionClassName)}>
            <div className="flex gap-x-2">
                <h3
                    className="font-semibold flex-1/5 text-left text-xs text-[var(--title-color)]"
                    style={
                        { "--title-color": themeColor } as React.CSSProperties
                    }
                >
                    {title}
                </h3>
                <div className="font-medium text-xs flex-4/5 whitespace-pre-line text-justify">{description}</div>
            </div>
            {isDivider && <Divider />}
        </section>
    );
};
