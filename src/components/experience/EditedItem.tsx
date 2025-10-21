import { Pencil, Trash } from "lucide-react";
import type { IExperience } from "../../types";
import { useState } from "react";
import { cn } from "../../utils";

interface Props {
    item: IExperience;
    removeIsDisabled?: boolean;
    onEditJob: () => void;
    onDeleteJob: () => void;
}

export const EditedItem = ({
    item,
    removeIsDisabled,
    onEditJob,
    onDeleteJob,
}: Props) => {
    const [question, setQuestion] = useState(false);

    return (
        <div className="flex justify-between items-center">
            <div>
                <h3 className="font-bold">{item.companyName}</h3>
                <span className="text-[10px]">{item.workDuration}</span>
            </div>
            {question ? (
                <div className="flex flex-col items-center">
                    <span className="italic font-semibold text-red-600">
                        Are you sure?
                    </span>
                    <div className="flex gap-x-2">
                        <button
                            type="button"
                            className="text-red-600 cursor-pointer hover:underline"
                            onClick={onDeleteJob}
                        >
                            yes
                        </button>
                        <button
                            type="button"
                            className="text-yellow-600 cursor-pointer hover:underline"
                            onClick={() => setQuestion(false)}
                        >
                            no
                        </button>
                    </div>
                </div>
            ) : (
                <div className="flex gap-x-1 mr-4">
                    <button
                        type="button"
                        onClick={onEditJob}
                        className="w-fit p-1 !text-xs text-white rounded hover:bg-green-600 duration-300 cursor-pointer group"
                    >
                        <Pencil className="w-4 h-4 text-green-600 group-hover:text-white transition-colors duration-300" />
                    </button>
                    <button
                        type="button"
                        onClick={() => setQuestion(true)}
                        className="w-fit p-1 !text-xs text-white rounded hover:bg-red-600 duration-300 cursor-pointer group disabled:pointer-events-none"
                        disabled={removeIsDisabled}
                    >
                        <Trash
                            className={cn(
                                "w-4 h-4 text-red-600 group-hover:text-white transition-colors duration-300",
                                removeIsDisabled && "text-gray-500"
                            )}
                        />
                    </button>
                </div>
            )}
        </div>
    );
};
