import { Check, X } from "lucide-react";
import { forwardRef } from "react";
import { useFormik } from "formik";
import type { AddJobForm, IExperience } from "../../types";
import { AddProjectForm } from "./AddProjectForm";
import { cn, DEFAULT_PROJECT, INDEX_SHIFT } from "../../utils";
import { v4 as uuidv4 } from "uuid";
import { useGeneralStore } from "../../store/general";

interface Props {
    editedItem: IExperience | null;
    closeEditing: () => void;
}

export const AddJob = forwardRef<HTMLFormElement, Props>(
    ({ editedItem, closeEditing }, ref) => {
        const { setExperience, setEditedExperience } = useGeneralStore();

        const validate = (values: AddJobForm) => {
            const errors: Record<string, string | Array<string>> = {};
            if (!values.companyName) {
                errors.companyName = "Company name is required";
            }

            if (!values.workDuration) {
                errors.workDuration = "Work duration is required";
            }

            const respErrors = values.responsibilities?.map((r) => {
                return r.responsibility.trim()
                    ? ""
                    : "Responsibility is required";
            });

            if (respErrors?.find((err) => !!err)) {
                errors.responsibilities = respErrors;
            }

            return errors;
        };

        const formik = useFormik<AddJobForm>({
            initialValues: {
                companyName: editedItem?.companyName || "",
                workDuration: editedItem?.workDuration || "",
                responsibilities: editedItem?.responsibilities || [
                    { ...DEFAULT_PROJECT, id: uuidv4() },
                ],
            },
            validate,
            onSubmit: (formValues) => {
                const responsibilities = formValues.responsibilities ?? [];
                const experienceToSave: IExperience = {
                    ...formValues,
                    id: editedItem?.id || uuidv4(),
                    responsibilities,
                };
                editedItem
                    ? setEditedExperience(experienceToSave)
                    : setExperience(experienceToSave);
                closeEditing();
            },
            validateOnChange: false,
            validateOnBlur: false,
        });

        const addProject = () => {
            formik.setFieldValue("responsibilities", [
                ...(formik.values.responsibilities ?? []),
                { ...DEFAULT_PROJECT, id: uuidv4() },
            ]);
        };

        const removeProject = (idxToRemove: number) => () => {
            if ((formik.values.responsibilities ?? []).length === INDEX_SHIFT)
                return;

            const updatedResponsibilities = (
                formik.values.responsibilities ?? []
            ).filter((_, idx) => idx !== idxToRemove);
            formik.setFieldValue("responsibilities", updatedResponsibilities);
        };

        return (
            <form
                className="flex flex-col gap-y-2 mt-2"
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
                        placeholder={
                            formik.errors.companyName ||
                            "Enter company and job title..."
                        }
                        className={cn(
                            "truncate text-xs border border-gray-300 bg-white rounded p-1 w-full focus:border-transparent focus:outline-2 focus:outline-offset-none focus:outline-[var(--theme-color)]",
                            formik.errors.companyName &&
                                "border-red-500 placeholder:text-red-500"
                        )}
                    />
                    <input
                        id="workDuration"
                        name="workDuration"
                        onChange={formik.handleChange}
                        value={formik.values.workDuration}
                        placeholder={
                            formik.errors.workDuration ||
                            "Enter work duration..."
                        }
                        className={cn(
                            "truncate text-xs border border-gray-300 bg-white rounded p-1 w-full focus:border-transparent focus:outline-2 focus:outline-offset-none focus:outline-[var(--theme-color)]",
                            formik.errors.workDuration &&
                                "border-red-500 placeholder:text-red-500"
                        )}
                    />
                </div>

                {formik.values.responsibilities?.map((p, idx) => (
                    <AddProjectForm
                        key={p.id + idx}
                        index={idx}
                        formik={formik}
                        removeIsDisabled={
                            formik.values.responsibilities?.length ===
                            INDEX_SHIFT
                        }
                        removeProject={removeProject(idx)}
                    />
                ))}
                <button
                    type="button"
                    className="text-gray-500 border border-gray-200 rounded-xl text-xs p-1 w-full cursor-pointer hover:bg-gray-200 duration-300"
                    onClick={addProject}
                >
                    Add project
                </button>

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
                        onClick={closeEditing}
                    >
                        <X className="text-yellow-600 group-hover:text-white transition-colors duration-300" />
                    </button>
                </div>
            </form>
        );
    }
);
