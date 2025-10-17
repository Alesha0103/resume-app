import type { IExperience } from "../../types";
import { EditedItem } from "./EditedItem";

interface Props {
    experience: IExperience[];
    saveChanges: () => void;
    cancelChanges: () => void;
}

export const EditExperience = ({
    experience,
    saveChanges,
    cancelChanges,
}: Props) => {
    console.log('experience', experience);

    return (
        <div>
            <EditedItem />
            <div className="flex gap-2">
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
