import { Check, X } from "lucide-react";
import { forwardRef, useState } from "react";
import { cn } from "../../utils";

const INDEX_SHIFT = 1;

export const AddJobForm = forwardRef<HTMLDivElement>((_, ref) => {
    const [responsibilityIds, setResponsibilityIds] = useState([0]);

    const addResponsibility = () => {
        const nextId =
            responsibilityIds.length > 0
                ? Math.max(...responsibilityIds) + INDEX_SHIFT
                : 0;
        setResponsibilityIds([...responsibilityIds, nextId]);
    };
    const handleRemove = (idToRemove: number) => {
        if (responsibilityIds.length === INDEX_SHIFT) return;
        setResponsibilityIds(
            responsibilityIds.filter((id) => id !== idToRemove)
        );
    };

    return (
        <div className="flex flex-col gap-y-2 mt-4" ref={ref}>
            <h3 className="self-center italic font-semibold text-gray-500">
                Company Info
            </h3>
            <div className="flex gap-x-2">
                <input
                    placeholder="Enter company and job title..."
                    className="truncate text-xs border border-gray-300 bg-white rounded p-1 w-full focus:border-transparent focus:outline-2 focus:outline-offset-none focus:outline-[var(--theme-color)]"
                />
                <input
                    placeholder="Enter work duration..."
                    className="truncate text-xs border border-gray-300 bg-white rounded p-1 w-full focus:border-transparent focus:outline-2 focus:outline-offset-none focus:outline-[var(--theme-color)]"
                />
            </div>

            <h3 className="self-center italic font-semibold text-gray-500">
                Project Info
            </h3>
            <div className="flex gap-2">
                <input
                    placeholder="Enter project name..."
                    className="truncate text-xs border border-gray-300 bg-white rounded p-1 w-full focus:border-transparent focus:outline-2 focus:outline-offset-none focus:outline-[var(--theme-color)]"
                />
                <input
                    placeholder="Enter project duration..."
                    className="truncate text-xs border border-gray-300 bg-white rounded p-1 w-full focus:border-transparent focus:outline-2 focus:outline-offset-none focus:outline-[var(--theme-color)]"
                />
            </div>
            {responsibilityIds.map((id) => (
                <div key={id} className="flex items-center gap-x-2">
                    <input
                        placeholder="Enter your responsibility..."
                        className="flex-1 w-full truncate text-xs border border-gray-300 bg-white rounded p-1 w-full focus:border-transparent focus:outline-2 focus:outline-offset-none focus:outline-[var(--theme-color)]"
                    />
                    <button
                        className="w-fit p-1 !text-xs rounded hover:bg-red-600 duration-300 cursor-pointer group disabled:pointer-events-none"
                        onClick={() => handleRemove(id)}
                        disabled={responsibilityIds.length === INDEX_SHIFT}
                    >
                        <X
                            className={cn(
                                "w-4 h-4 text-red-600 group-hover:text-white transition-colors duration-300",
                                responsibilityIds.length === INDEX_SHIFT &&
                                    "text-gray-500"
                            )}
                        />
                    </button>
                </div>
            ))}

            <button
                className="text-gray-500 border border-gray-200 rounded-xl text-xs p-1 w-full cursor-pointer hover:bg-gray-200 duration-300"
                onClick={addResponsibility}
            >
                Add responsibility
            </button>

            <div className="flex gap-2 mt-2 self-end">
                <button className="w-fit p-0.5 !text-xs text-white rounded hover:bg-green-600 duration-300 cursor-pointer group">
                    <Check className="text-green-600 group-hover:text-white transition-colors duration-300" />
                </button>
                <button className="w-fit p-0.5 !text-xs text-white rounded hover:bg-yellow-600 duration-300 cursor-pointer disabled:pointer-events-none group">
                    <X className="text-yellow-600 group-hover:text-white transition-colors duration-300" />
                </button>
            </div>
        </div>
    );
});
