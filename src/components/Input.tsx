import { memo, useState } from "react";
import { useGeneralStore } from "../store/general";

interface Props {
    initialValue: string;
    onSave?: (value: any) => void;
    renderDisplay?: (text: string) => React.ReactNode;
}

export const Input = memo(({ initialValue, onSave, renderDisplay }: Props) => {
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

    return (
        <div
            style={{ "--theme-color": themeColor } as React.CSSProperties}
        >
            {editing ? (
                <div className="flex flex-col gap-2 w-2/3 mx-auto">
                    <input
                        id="input"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        className=" border border-gray-300 rounded p-2 w-full focus:outline-2 focus:outline-offset-none focus:outline-[var(--theme-color)]"
                    />
                    <div className="flex gap-2">
                        <button
                            onClick={handleSave}
                            className="px-2 py-1 bg-green-600 !text-xs text-white rounded hover:bg-green-700 duration-300 cursor-pointer"
                        >
                            Save
                        </button>
                        <button
                            onClick={handleCancel}
                            className="px-2 py-1 bg-gray-400 !text-xs text-white rounded hover:bg-gray-500 duration-300 cursor-pointer disabled:pointer-events-none"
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
});
