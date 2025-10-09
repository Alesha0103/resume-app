import type { FC } from "react";
import type { IExperience } from "../types";
import { cn } from "../utils";

interface Props {
    experience: IExperience[];
}

export const Experience: FC<Props> = ({ experience }) => {
    const formatResponsibilities = (
        text: string,
        responsibilityOnly?: boolean
    ): string => {
        if (responsibilityOnly) return text;

        return (
            "– " +
            text
                .trim()
                .split(". ")
                .filter(Boolean)
                .map((sentence) => sentence.trim().replace(/\.$/, ""))
                .join(".\n– ") +
            "."
        );
    };

    return (
        <div className="font-medium text-xs flex-4/5 whitespace-pre-line text-justify">
            {experience.map((exp: IExperience) => {
                return (
                    <div key={exp.companyName}>
                        <h3 className="font-bold">{exp.companyName}</h3>
                        <span className="text-[10px]">{exp.workDuration}</span>
                        <ul className="py-1">
                            {exp.responsibilities.map((r, idx) => {
                                if (
                                    !r.projectName &&
                                    !r.projectDuration &&
                                    !r.responsibility
                                )
                                    return null;

                                return (
                                    <li
                                        key={idx}
                                        className="flex gap-x-2 ml-4 mt-1"
                                    >
                                        •
                                        <div id="TEST_ID">
                                            {(r.projectName ||
                                                r.projectDuration) && (
                                                <div className="mb-1">
                                                    <span className="italic font-medium">
                                                        {r.projectName}
                                                    </span>{" "}
                                                    <span className="italic text-[10px]">
                                                        {r.projectDuration &&
                                                            `${r.projectDuration}: `}
                                                    </span>{" "}
                                                    <br />
                                                </div>
                                            )}
                                            <p
                                                className={cn(
                                                    (r.projectName ||
                                                        r.projectDuration) &&
                                                        "ml-0"
                                                )}
                                            >
                                                {formatResponsibilities(
                                                    r.responsibility,
                                                    !r.projectName &&
                                                        !r.projectDuration
                                                )}
                                            </p>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                );
            })}
        </div>
    );
};
