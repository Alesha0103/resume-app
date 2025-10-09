import { useMemo, type FC } from "react";
import { Divider } from "./Divider";
import { cn } from "../utils";
import { useGeneralStore } from "../store/general";
import { Contacts } from "./Contacts";

interface IParagraph {
    id: string;
    title: string;
    description: string;
}

interface Props {
    paragraph: IParagraph;
    sectionClassName?: string;
    isDivider?: boolean;
}

export const Paragraph: FC<Props> = ({
    paragraph,
    sectionClassName,
    isDivider,
}) => {
    const { themeColor } = useGeneralStore();

    const renderDescription = useMemo(() => {
        if (paragraph.id === "contacts")
            return <Contacts description={paragraph.description} />;
        return (
            <div className="font-medium text-xs flex-4/5 whitespace-pre-line text-justify">
                {paragraph?.description}
            </div>
        );
    }, [paragraph]);

    return (
        <section className={cn("bg-white p-page", sectionClassName)}>
            <div className="flex gap-x-2">
                <h3
                    className="font-semibold flex-1/5 text-left text-xs text-[var(--theme-color)]"
                    style={
                        { "--theme-color": themeColor } as React.CSSProperties
                    }
                >
                    {paragraph?.title}
                </h3>
                {renderDescription}
            </div>
            {isDivider && <Divider />}
        </section>
    );
};
