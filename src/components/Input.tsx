import { memo, useEffect, useRef, useState } from "react";
import { useGeneralStore } from "../store/general";
import { cn } from "../utils";

interface Props {
    initialValue: string;
    outerClassName?: string;
    onSave?: (value: any) => void;
    renderDisplay?: (text: string) => React.ReactNode;
}

export const Input = memo(
    ({ initialValue, outerClassName, onSave, renderDisplay }: Props) => {
        const formRef = useRef<HTMLDivElement | null>(null);

        const [text, setText] = useState(initialValue);
        const [editing, setEditing] = useState(!initialValue);

        const { themeColor } = useGeneralStore();

        const handleSave = () => {
            setEditing(false);
            onSave?.(text);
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
                        <input
                            id={initialValue}
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            className="border border-gray-300 bg-white rounded p-1 w-full focus:outline-2 focus:outline-offset-none focus:outline-[var(--theme-color)] text-[var(--theme-color)] font-semibold"
                        />
                        <div className="flex gap-2">
                            <button
                                onClick={handleSave}
                                className="w-fit px-1.5 py-1 bg-green-600 !text-xs text-white rounded hover:bg-green-700 duration-300 cursor-pointer"
                            >
                                Save
                            </button>
                            <button
                                onClick={handleCancel}
                                className="w-fit px-1.5 py-1 bg-gray-400 !text-xs text-white rounded hover:bg-gray-500 duration-300 cursor-pointer disabled:pointer-events-none"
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
