import { useMemo, type FC } from "react";
import { Divider } from "./Divider";
import { cn } from "../../utils";
import { useGeneralStore } from "../../store/general";
import { Contacts } from "../contacts/Contacts";
import type { IContact, IExperience, IParagraph } from "../../types";
import { Experience } from "../experience/Experience";
import { Input } from "./Input";
import { TextArea } from "./TextArea";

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
    const { setParagraphTitle } = useGeneralStore();

    const renderDescription = useMemo(() => {
        if (paragraph.id === "contacts")
            return (
                <Contacts description={paragraph.description as IContact[]} />
            );
        if (paragraph.id === "experience")
            return (
                <Experience
                    description={paragraph.description as IExperience[]}
                />
            );
        return (
            <TextArea
                paragraphId={paragraph.id}
                outerClassName="flex-4/5"
                initialValue={paragraph?.description as string}
                renderDisplay={(text) => (
                    <div className="pt-1 font-medium text-xs flex-4/5 whitespace-pre-line text-justify">
                        {text}
                    </div>
                )}
            />
        );
    }, [paragraph]);

    return (
        <div className={cn("p-page flex flex-col gap-y-4", sectionClassName)}>
            <div className="flex gap-x-2">
                <Input
                    outerClassName="flex-1/5 text-xs"
                    initialValue={paragraph?.title}
                    onSave={setParagraphTitle}
                    renderDisplay={(text) => (
                        <h3 className="font-semibold p-1 border border-transparent text-left text-xs text-[var(--theme-color)]">
                            {text}
                        </h3>
                    )}
                />
                {renderDescription}
            </div>
            {isDivider && <Divider />}
        </div>
    );
};
