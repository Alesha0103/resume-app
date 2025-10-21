import { DEFAULT_CONTACT, INDEX_SHIFT } from "../../utils";
import { v4 as uuidv4 } from "uuid";
import { AddContactForm } from "./AddContactForm";
import { Check, X } from "lucide-react";
import { useFormik, type FormikErrors } from "formik";
import type {
    ContactErrors,
    ContactForm,
    IContact,
    ValidateContactsErrors,
} from "../../types";
import { useGeneralStore } from "../../store/general";

interface Props {
    contacts?: IContact[];
    closeEditing: () => void;
}

export const EditContacts = ({ contacts, closeEditing }: Props) => {
    const { setContacts } = useGeneralStore();

    const validate = (
        values: ContactForm
    ): FormikErrors<ValidateContactsErrors> => {
        const errors: FormikErrors<ValidateContactsErrors> = {};

        const contactErrors = values.contacts?.map((r) => {
            const internalError: ContactErrors = { resourse: "", contact: "" };
            r.resource.trim()
                ? (internalError.resourse = "")
                : (internalError.resourse = "Required");
            r.contact.trim()
                ? (internalError.contact = "")
                : (internalError.contact = "Required");
            return internalError;
        });

        if (
            contactErrors?.find((err) => err.resourse) ||
            contactErrors?.find((err) => err.contact)
        ) {
            errors.contacts = contactErrors;
        }
        return errors;
    };

    const formik = useFormik<ContactForm>({
        initialValues: {
            contacts: contacts || [{ ...DEFAULT_CONTACT, id: uuidv4() }],
        },
        validate,
        onSubmit: (values) => {
            setContacts(values.contacts);
            closeEditing();
        },
        validateOnChange: false,
        validateOnBlur: false,
    });

    const addContact = () => {
        formik.setFieldValue("contacts", [
            ...(formik.values.contacts ?? []),
            { ...DEFAULT_CONTACT, id: uuidv4() },
        ]);
    };

    const removeContact = (idxToRemove: number) => () => {
        if ((formik.values.contacts ?? []).length === INDEX_SHIFT) return;
        const updatedContacts = formik.values.contacts?.filter(
            (_, idx) => idx !== idxToRemove
        );
        formik.setFieldValue("contacts", updatedContacts);
    };

    return (
        <form
            className="flex-4/5 flex flex-col gap-y-2"
            onSubmit={formik.handleSubmit}
        >
            {(formik.values.contacts ?? []).map((contact, idx) => (
                <AddContactForm
                    key={contact.id}
                    index={idx}
                    formik={formik}
                    removeIsDisabled={
                        (formik.values.contacts?.length ?? 0) === INDEX_SHIFT
                    }
                    onDeleteContact={removeContact(idx)}
                />
            ))}
            <button
                type="button"
                className="mt-2 text-gray-500 border border-gray-200 rounded-xl text-xs p-1 w-full cursor-pointer hover:bg-gray-200 duration-300"
                onClick={addContact}
            >
                Add contact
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
};
