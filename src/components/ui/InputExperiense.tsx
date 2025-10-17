import { memo, useRef, useState } from "react";
import { useGeneralStore } from "../../store/general";
import { cn } from "../../utils";
import { useClickOutside } from "../../hooks/useClickOutside";
import { Check, Trash, X } from "lucide-react";

interface Props {
    placeholder: string;
    initialValue: string;
    outerClassName?: string;
    onSave?: (value: any) => void;
    onDelete?: () => void;
    onDeleteCompany?: () => void;
    renderDisplay?: (text: string) => React.ReactNode;
}

export const InputExperiense = memo(
    ({
        placeholder,
        initialValue,
        outerClassName,
        onSave,
        onDelete,
        onDeleteCompany,
        renderDisplay,
    }: Props) => {
        const formRef = useRef<HTMLDivElement | null>(null);

        const [text, setText] = useState(initialValue);
        const [editing, setEditing] = useState(!initialValue);

        useClickOutside(formRef, editing, () => setEditing(false));

        const { themeColor } = useGeneralStore();

        const handleSave = () => {
            setEditing(false);
            onSave?.(text);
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
                    <div className="flex gap-2 items-center" ref={formRef}>
                        <input
                            placeholder={placeholder}
                            id={initialValue}
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            className="border border-gray-300 bg-white rounded p-1 w-full focus:border-transparent focus:outline-2 focus:outline-offset-none focus:outline-[var(--theme-color)]"
                        />
                        <div className="flex items-center">
                            <Check
                                className="text-green-600 cursor-pointer w-5 h-5"
                                onClick={handleSave}
                            />
                            <X
                                className="text-yellow-600 cursor-pointer w-5 h-5"
                                onClick={handleCancel}
                            />
                            {onDelete && (
                                <Trash
                                    className="text-red-600 cursor-pointer w-4 h-4"
                                    onClick={onDelete}
                                />
                            )}
                        </div>
                    </div>
                ) : (
                    <div className="flex gap-x-4 items-center">
                        <div
                            onClick={() => setEditing(true)}
                            className="cursor-pointer flex-1"
                        >
                            {renderDisplay ? (
                                renderDisplay(text)
                            ) : (
                                <p className="font-medium text-xs whitespace-pre-line text-justify">
                                    {text}
                                </p>
                            )}
                        </div>
                        {onDeleteCompany && (
                            <button className="w-fit p-1 !text-xs rounded hover:bg-red-600 duration-300 cursor-pointer group">
                                <Trash
                                    className="w-4 h-4 text-red-600 group-hover:text-white transition-colors duration-300"
                                    onClick={onDeleteCompany}
                                />
                            </button>
                        )}
                    </div>
                )}
            </div>
        );
    }
);
