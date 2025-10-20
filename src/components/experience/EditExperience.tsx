import { useRef, useState } from "react";
import type { IExperience } from "../../types";
import { EditedItem } from "./EditedItem";
import { AddJob } from "../ui/AddJob";
import { useClickOutside } from "../../hooks/useClickOutside";

interface Props {
    jobs: IExperience[];
    saveChanges: () => void;
    cancelChanges: () => void;
}

export const EditExperience = ({ jobs, saveChanges, cancelChanges }: Props) => {
    const formRef = useRef<HTMLFormElement | null>(null);
    const [adding, setAdding] = useState(false);

    useClickOutside(formRef, adding, () => setAdding(false));

    return (
        <div>
            {adding ? (
                <AddJob ref={formRef} closeEditing={() => setAdding(false)} />
            ) : (
                <>
                    <div className="flex flex-col gap-y-2">
                        {jobs.map((job, idx) => {
                            return (
                                <EditedItem
                                    item={job}
                                    key={job.companyName + idx}
                                />
                            );
                        })}
                    </div>
                    <button
                        className="mt-2 text-slate-500 border border-gray-200 rounded-xl text-xs p-1 w-full cursor-pointer hover:bg-gray-200 duration-300"
                        onClick={() => setAdding(true)}
                    >
                        Add one more job
                    </button>
                </>
            )}

            <div className="flex gap-2 mt-2">
                <button
                    onClick={saveChanges}
                    className="w-fit px-1.5 py-1 bg-green-600 !text-xs text-white rounded hover:bg-green-700 duration-300 cursor-pointer"
                >
                    Save
                </button>
                <button
                    onClick={cancelChanges}
                    className="w-fit px-1.5 py-1 bg-gray-400 !text-xs text-white rounded hover:bg-gray-500 duration-300 cursor-pointer disabled:pointer-events-none"
                >
                    Cancel
                </button>
            </div>
        </div>
    );
};
