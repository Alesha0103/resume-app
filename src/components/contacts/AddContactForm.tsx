import { Trash } from "lucide-react";
import { cn } from "../../utils";
import type { useFormik } from "formik";
import type { ContactErrors, ContactForm } from "../../types";

interface Props {
    index: number;
    formik: ReturnType<typeof useFormik<ContactForm>>;
    removeIsDisabled: boolean;
    onDeleteContact: () => void;
}

export const AddContactForm = ({
    index,
    formik,
    removeIsDisabled,
    onDeleteContact,
}: Props) => {
    const formError = formik.errors?.contacts?.[index] as ContactErrors;

    return (
        <div className="flex gap-x-2">
            <input
                name={`contacts[${index}].resource`}
                value={formik.values.contacts?.[index].resource}
                onChange={formik.handleChange}
                placeholder={formError?.resourse || "Resource..."}
                type="text"
                className={cn(
                    "basis-1/4 truncate text-xs border border-gray-300 bg-white rounded p-1 w-full focus:border-transparent focus:outline-2 focus:outline-offset-none focus:outline-[var(--theme-color)]",
                    formError?.resourse &&
                        "border-red-600 placeholder:text-red-600"
                )}
            />
            <input
                name={`contacts[${index}].contact`}
                value={formik.values.contacts?.[index].contact}
                onChange={formik.handleChange}
                placeholder={formError?.contact || "Contact..."}
                type="text"
                className={cn(
                    "basis-3/4 truncate text-xs border border-gray-300 bg-white rounded p-1 w-full focus:border-transparent focus:outline-2 focus:outline-offset-none focus:outline-[var(--theme-color)]",
                    formError?.contact &&
                        "border-red-600 placeholder:text-red-600"
                )}
            />
            <button
                type="button"
                onClick={onDeleteContact}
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
    );
};
