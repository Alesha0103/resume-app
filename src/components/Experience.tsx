import type { FC } from "react";
import type { IExperience } from "../types";

interface Props {
    experience: IExperience[];
}

export const Experience: FC<Props> = ({ experience }) => {
    const formatResponsibilities = (
        text: string,
        responsibilityOnly?: boolean
    ) => {
        if (responsibilityOnly) return text;

        const textResult = text.trim().split(". ");
        return textResult.map((result, idx) => {
            const sentence = result.trim().endsWith(".")
                ? result.trim()
                : result.trim() + ".";
            return (
                <p className="flex gap-x-2" key={idx}>
                    <span>–</span>
                    {sentence}
                </p>
            );
        });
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
                                        className="flex gap-x-2 ml-2 mt-1"
                                    >
                                        <span className="font-extrabold text-md">
                                            •
                                        </span>
                                        <div id="TEST_ID">
                                            {(r.projectName ||
                                                r.projectDuration) && (
                                                <div className="mb-0">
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
                                            {formatResponsibilities(
                                                r.responsibility,
                                                !r.projectName &&
                                                    !r.projectDuration
                                            )}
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
