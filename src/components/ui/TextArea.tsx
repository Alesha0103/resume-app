import { memo, useRef, useState } from "react";
import { useGeneralStore } from "../../store/general";
import { cn } from "../../utils";
import { useClickOutside } from "../../hooks/useClickOutside";
import type { ParagraphId } from "../../enums";

interface Props {
    paragraphId: ParagraphId;
    initialValue: string;
    outerClassName?: string;
    renderDisplay?: (text: string) => React.ReactNode;
}

export const TextArea = memo(
    ({ paragraphId, initialValue, outerClassName, renderDisplay }: Props) => {
        const formRef = useRef<HTMLDivElement | null>(null);

        const [text, setText] = useState(initialValue);
        const [editing, setEditing] = useState(!initialValue);

        useClickOutside(formRef, editing, () => setEditing(false));

        const { themeColor, setParagraph } = useGeneralStore();

        const handleSave = () => {
            if (!text.trim()) return;
            setParagraph(paragraphId, text);
            setEditing(false);
        };
        const handleCancel = () => {
            if (!initialValue) return;
            setEditing(false);
        };

        return (
            <div
                className={cn(outerClassName)}
                style={{ "--theme-color": themeColor } as React.CSSProperties}
            >
                {editing ? (
                    <div className="flex flex-col gap-2" ref={formRef}>
                        <textarea
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            className="text-xs border border-gray-300 rounded p-2 w-full min-h-32 focus:border-transparent focus:outline-2 focus:outline-offset-none focus:outline-[var(--theme-color)]"
                        />
                        <div className="flex gap-2">
                            <button
                                onClick={handleSave}
                                className="w-fit px-1.5 py-1 bg-green-600 text-white !text-xs rounded hover:bg-green-700 duration-300 cursor-pointer disabled:bg-gray-300"
                                disabled={!text.trim()}
                            >
                                Save
                            </button>
                            <button
                                onClick={handleCancel}
                                className="w-fit px-1.5 py-1 bg-gray-400 text-white !text-xs rounded hover:bg-gray-500 duration-300 cursor-pointer disabled:pointer-events-none"
                                disabled={!initialValue}
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                ) : (
                    <div
                        onClick={() => setEditing(true)}
                        className="cursor-pointer"
                    >
                        {renderDisplay ? (
                            renderDisplay(text)
                        ) : (
                            <p className="font-medium text-xs whitespace-pre-line text-justify">
                                {text}
                            </p>
                        )}
                    </div>
                )}
            </div>
        );
    }
);
