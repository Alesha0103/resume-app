import { useRef, useState } from "react";
import type { IExperience } from "../../types";
import { EditedItem } from "./EditedItem";
import { AddJob } from "./AddJob";
import { ArrowBigLeft } from "lucide-react";
import { useGeneralStore } from "../../store/general";
import { INDEX_SHIFT } from "../../utils";

interface Props {
    jobs: IExperience[];
    closeEditing: () => void;
}

export const EditExperience = ({ jobs, closeEditing }: Props) => {
    const formRef = useRef<HTMLFormElement | null>(null);
    const [adding, setAdding] = useState(false);
    const [editedItem, setEditedItem] = useState<IExperience | null>(null);

    const { setDeleteExperience } = useGeneralStore();

    const handleEditJob = (job: IExperience) => () => {
        setAdding(true);
        setEditedItem(job);
    };

    const handleDeleteJob = (id: string) => () => {
        if (jobs.length === INDEX_SHIFT) return;
        setDeleteExperience(id);
    };

    return (
        <div>
            {adding ? (
                <AddJob
                    ref={formRef}
                    closeEditing={() => setAdding(false)}
                    editedItem={editedItem}
                />
            ) : (
                <>
                    <div className="flex flex-col gap-y-2">
                        {jobs.map((job, idx) => {
                            return (
                                <EditedItem
                                    item={job}
                                    removeIsDisabled={
                                        jobs.length === INDEX_SHIFT
                                    }
                                    key={job.companyName + idx}
                                    onEditJob={handleEditJob(job)}
                                    onDeleteJob={handleDeleteJob(job.id)}
                                />
                            );
                        })}
                    </div>
                    <button
                        type="button"
                        className="mt-2 text-slate-500 border border-gray-200 rounded-xl text-xs p-1 w-full cursor-pointer hover:bg-gray-200 duration-300"
                        onClick={() => setAdding(true)}
                    >
                        Add one more job
                    </button>
                    <button
                        type="button"
                        onClick={closeEditing}
                        className="mt-4 w-fit px-2 py-1 bg-green-600 !text-xs text-white rounded hover:bg-green-700 duration-300 cursor-pointer flex items-center gap-x-1"
                    >
                        <ArrowBigLeft className="w-4 h-4" />
                        <span>Back</span>
                    </button>
                </>
            )}
        </div>
    );
};
