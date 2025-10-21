import { useState, type FC } from "react";
import { useGeneralStore } from "../../store/general";
import type { IContact } from "../../types";
import { EditContacts } from "./EditContacts";

interface Props {
    description: IContact[];
}

export const Contacts: FC<Props> = ({ description }) => {
    const { themeColor } = useGeneralStore();
    const [editing, setEditing] = useState(false);

    return editing ? (
        <EditContacts
            closeEditing={() => setEditing(false)}
            contacts={description}
        />
    ) : (
        <div
            className="font-medium text-xs flex-4/5 whitespace-pre-line text-justify cursor-pointer"
            onClick={() => setEditing(true)}
        >
            {description.map((el: IContact) => {
                const isEmail = el.resource.toLowerCase() === "email";
                const href = isEmail ? `mailto:${el.contact}` : el.contact;
                const target = isEmail ? undefined : "_blank";
                const rel = isEmail ? undefined : "noopener noreferrer";
                return (
                    <div className="flex gap-x-2" key={el.resource}>
                        <span className="basis-1/6 ">{el.resource}:</span>
                        <a
                            onClick={(e) => e.stopPropagation()}
                            href={href}
                            target={target}
                            rel={rel}
                            className="hover:underline hover:text-[var(--theme-color)]"
                            style={
                                {
                                    "--theme-color": themeColor,
                                } as React.CSSProperties
                            }
                        >
                            {el.contact}
                        </a>
                    </div>
                );
            })}
        </div>
    );
};
