import { Check, X } from "lucide-react";
import { forwardRef, useState } from "react";
import { useFormik } from "formik";
import type { AddJobForm } from "../../types";
import { AddProjectForm } from "./AddProjectForm";
import { DEFAULT_PROJECT, INDEX_SHIFT } from "../../utils";

interface Props {
    handleCancel: () => void;
}

export const AddJob = forwardRef<HTMLFormElement, Props>(
    ({ handleCancel }, ref) => {
        const [projects, setProjects] = useState([DEFAULT_PROJECT]);

        const addProject = () => {
            setProjects([...projects, DEFAULT_PROJECT]);
        };
        const removeProject = (idxToRemove: number) => () => {
            if (projects.length === INDEX_SHIFT) return;
            setProjects((prev) => prev.filter((_, idx) => idx !== idxToRemove));
        };

        const validate = (values: AddJobForm) => {
            const errors: Record<string, string> = {};
            if (!values.companyName) {
                errors.companyName = "Required";
            }

            if (!values.workDuration) {
                errors.workDuration = "Required";
            }

            if (!values.responsibilities) {
                errors.responsibilities = "Required";
            }

            return errors;
        };

        const formik = useFormik<AddJobForm>({
            initialValues: {
                companyName: "",
                workDuration: "",
                responsibilities: [],
            },
            validate,
            onSubmit: (formValues) => console.log("formValues", formValues),
        });

        return (
            <form
                className="flex flex-col gap-y-2 mt-4"
                ref={ref}
                onSubmit={formik.handleSubmit}
            >
                <h3 className="self-center italic font-semibold text-gray-500">
                    Company Info
                </h3>
                <div className="flex gap-x-2">
                    <input
                        id="companyName"
                        name="companyName"
                        onChange={formik.handleChange}
                        value={formik.values.companyName}
                        placeholder="Enter company and job title..."
                        className="truncate text-xs border border-gray-300 bg-white rounded p-1 w-full focus:border-transparent focus:outline-2 focus:outline-offset-none focus:outline-[var(--theme-color)]"
                    />
                    <input
                        id="workDuration"
                        name="workDuration"
                        onChange={formik.handleChange}
                        value={formik.values.workDuration}
                        placeholder="Enter work duration..."
                        className="truncate text-xs border border-gray-300 bg-white rounded p-1 w-full focus:border-transparent focus:outline-2 focus:outline-offset-none focus:outline-[var(--theme-color)]"
                    />
                </div>

                {projects.map((p, idx) => (
                    <AddProjectForm
                        key={p.id + idx}
                        project={p}
                        removeIsDisabled={projects.length === INDEX_SHIFT}
                        addProject={addProject}
                        removeProject={removeProject(idx)}
                    />
                ))}

                <div className="flex gap-2 mt-2 self-end">
                    <button
                        className="w-fit p-0.5 !text-xs text-white rounded hover:bg-green-600 duration-300 cursor-pointer group"
                        type="submit"
                    >
                        <Check className="text-green-600 group-hover:text-white transition-colors duration-300" />
                    </button>
                    <button
                        type="button"
                        className="w-fit p-0.5 !text-xs text-white rounded hover:bg-yellow-600 duration-300 cursor-pointer disabled:pointer-events-none group"
                        onClick={handleCancel}
                    >
                        <X className="text-yellow-600 group-hover:text-white transition-colors duration-300" />
                    </button>
                </div>
            </form>
        );
    }
);
