import type { IExperience } from "../../types";

interface Props {
    experience: IExperience;
}

export const ExperienceItem = ({ experience }: Props) => {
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
        <div>
            <h3 className="font-bold">{experience.companyName}</h3>
            <span className="text-[10px]">{experience.workDuration}</span>
            <ul className="py-1">
                {experience.responsibilities.map((r, idx) => {
                    if (
                        !r.projectName &&
                        !r.projectDuration &&
                        !r.responsibility
                    )
                        return null;

                    return (
                        <li key={idx} className="flex gap-x-2 ml-2 mt-1">
                            <span className="font-extrabold text-md">•</span>
                            <div id="TEST_ID">
                                {(r.projectName || r.projectDuration) && (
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
                                    !r.projectName && !r.projectDuration
                                )}
                            </div>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
};
