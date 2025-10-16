import { memo, useEffect, useRef, useState } from "react";
import { useGeneralStore } from "../store/general";
import { cn } from "../utils";

interface Props {
    initialValue: string;
    outerClassName?: string;
    renderDisplay?: (text: string) => React.ReactNode;
}

export const TextArea = memo(
    ({ initialValue, outerClassName, renderDisplay }: Props) => {
        const formRef = useRef<HTMLDivElement | null>(null);

        const [text, setText] = useState(initialValue);
        const [editing, setEditing] = useState(!initialValue);

        const { themeColor } = useGeneralStore();

        const handleSave = () => {
            setEditing(false);
        };
        const handleCancel = () => {
            if (!initialValue) return;
            setEditing(false);
        };

        useEffect(() => {
            if (!editing) return;

            const handleClickOutside = (e: MouseEvent) => {
                if (
                    formRef.current &&
                    !formRef.current.contains(e.target as Node)
                ) {
                    setEditing(false);
                }
            };

            document.addEventListener("mousedown", handleClickOutside);
            return () => {
                document.removeEventListener("mousedown", handleClickOutside);
            };
        }, [editing, setEditing]);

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
                            className="text-xs border border-gray-300 rounded p-2 w-full min-h-32 focus:outline-2 focus:outline-offset-none focus:outline-[var(--theme-color)]"
                        />
                        <div className="flex gap-2">
                            <button
                                onClick={handleSave}
                                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 duration-300 cursor-pointer"
                            >
                                Save
                            </button>
                            <button
                                onClick={handleCancel}
                                className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500 duration-300 cursor-pointer disabled:pointer-events-none"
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
