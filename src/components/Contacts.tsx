import { type FC } from "react";
import { useGeneralStore } from "../store/general";

interface IContact {
    resource: string;
    contact: string;
}

interface Props {
    description: string;
}

export const Contacts: FC<Props> = ({ description }) => {
    const json = JSON.parse(description);
    const { themeColor } = useGeneralStore();

    return (
        <div className="font-medium text-xs flex-4/5 whitespace-pre-line text-justify">
            {json.map((el: IContact) => {
                const isEmail = el.resource.toLowerCase() === "email";
                const href = isEmail ? `mailto:${el.contact}` : el.contact;
                const target = isEmail ? undefined : "_blank";
                const rel = isEmail ? undefined : "noopener noreferrer";
                return (
                    <div className="flex gap-x-2" key={el.resource}>
                        <span className="basis-1/6 ">{el.resource}:</span>
                        <a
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
