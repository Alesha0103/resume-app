import { Trash } from "lucide-react";
import { cn } from "../../utils";
import type { AddJobForm } from "../../types";
import type { useFormik } from "formik";

interface Props {
    index: number;
    removeIsDisabled: boolean;
    formik: ReturnType<typeof useFormik<AddJobForm>>;
    removeProject: () => void;
}

export const AddProjectForm = ({
    index,
    formik,
    removeIsDisabled,
    removeProject,
}: Props) => {
    return (
        <div className="flex flex-col gap-y-2 mb-1">
            <div className="relative flex items-center justify-center">
                <h3 className="text-center italic font-semibold text-gray-500">
                    Project Info
                </h3>
                <button
                    type="button"
                    className="absolute right-0 w-fit p-1 !text-xs rounded hover:bg-red-600 duration-300 cursor-pointer group disabled:pointer-events-none"
                    onClick={removeProject}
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
            <div className="flex gap-2">
                <input
                    name={`responsibilities[${index}].projectName`}
                    value={formik.values.responsibilities?.[index].projectName}
                    onChange={formik.handleChange}
                    placeholder="Enter project name..."
                    className={
                        "truncate text-xs border border-gray-300 bg-white rounded p-1 w-full focus:border-transparent focus:outline-2 focus:outline-offset-none focus:outline-[var(--theme-color)]"
                    }
                />
                <input
                    name={`responsibilities[${index}].projectDuration`}
                    value={
                        formik.values.responsibilities?.[index].projectDuration
                    }
                    onChange={formik.handleChange}
                    placeholder="Enter project duration..."
                    className="truncate text-xs border border-gray-300 bg-white rounded p-1 w-full focus:border-transparent focus:outline-2 focus:outline-offset-none focus:outline-[var(--theme-color)]"
                />
            </div>
            <div className="flex items-center gap-x-2">
                <textarea
                    name={`responsibilities[${index}].responsibility`}
                    value={
                        formik.values.responsibilities?.[index].responsibility
                    }
                    onChange={formik.handleChange}
                    placeholder="Enter your responsibilities..."
                    className={cn(
                        "flex-1 w-full min-h-16 max-h-50 truncate text-xs border border-gray-300 bg-white rounded p-1 focus:border-transparent focus:outline-2 focus:outline-offset-none focus:outline-[var(--theme-color)]",
                        !!formik.errors.responsibilities?.[index] &&
                            "border-red-500 placeholder:text-red-500"
                    )}
                />
            </div>
        </div>
    );
};
