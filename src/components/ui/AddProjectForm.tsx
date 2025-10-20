import { Plus, X } from "lucide-react";
import { useState } from "react";
import { cn, INDEX_SHIFT } from "../../utils";
import type { IProject } from "../../types";

interface Props {
    project: IProject;
    removeIsDisabled: boolean;
    addProject: () => void;
    removeProject: () => void;
}

export const AddProjectForm = ({
    project,
    removeIsDisabled,
    addProject,
    removeProject,
}: Props) => {
    const [responsibilityIds, setResponsibilityIds] = useState([0]);

    const addResponsibility = () => {
        const nextId =
            responsibilityIds.length > 0
                ? Math.max(...responsibilityIds) + INDEX_SHIFT
                : 0;
        setResponsibilityIds([...responsibilityIds, nextId]);
    };
    const removeResponsibility = (idToRemove: number) => {
        if (responsibilityIds.length === INDEX_SHIFT) return;
        setResponsibilityIds(
            responsibilityIds.filter((id) => id !== idToRemove)
        );
    };

    return (
        <>
            <div className="relative flex items-center justify-center">
                <h3 className="text-center italic font-semibold text-gray-500">
                    Project Info
                </h3>
                <div className="absolute right-1/4 flex items-center gap-x-1">
                    <button
                        type="button"
                        className="w-fit p-0.5 !text-xs text-white rounded hover:bg-green-600 duration-300 cursor-pointer group"
                        onClick={addProject}
                    >
                        <Plus className="w-4 h-4 text-green-600 group-hover:text-white transition-colors duration-300" />
                    </button>
                    <button
                        type="button"
                        className="w-fit p-1 !text-xs rounded hover:bg-red-600 duration-300 cursor-pointer group disabled:pointer-events-none"
                        onClick={removeProject}
                        disabled={removeIsDisabled}
                    >
                        <X
                            className={cn(
                                "w-4 h-4 text-red-600 group-hover:text-white transition-colors duration-300",
                                removeIsDisabled && "text-gray-500"
                            )}
                        />
                    </button>
                </div>
            </div>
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
                        type="button"
                        className="w-fit p-1 !text-xs rounded hover:bg-red-600 duration-300 cursor-pointer group disabled:pointer-events-none"
                        onClick={() => removeResponsibility(id)}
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
                type="button"
                className="text-gray-500 border border-gray-200 rounded-xl text-xs p-1 w-full cursor-pointer hover:bg-gray-200 duration-300"
                onClick={addResponsibility}
            >
                Add responsibility
            </button>
        </>
    );
};
