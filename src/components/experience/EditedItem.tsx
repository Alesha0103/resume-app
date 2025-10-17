import type { IExperience } from "../../types";
import { InputExperiense } from "../ui/InputExperiense";

interface Props {
    item: IExperience;
}

export const EditedItem = ({ item }: Props) => {
    const formatResponsibilities = (
        text: string,
        responsibilityOnly?: boolean
    ) => {
        if (responsibilityOnly) return <p>{text}</p>;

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
            <InputExperiense
                placeholder="Enter company and job title..."
                initialValue={item.companyName}
                renderDisplay={(text) => <h3 className="font-bold">{text}</h3>}
                onDeleteCompany={() => console.log("Delete company!")}
            />
            <InputExperiense
                placeholder="Enter work duration..."
                initialValue={item.workDuration}
                renderDisplay={(text) => (
                    <span className="text-[10px]">{text}</span>
                )}
            />
            {/* <ul className="py-1">
                {item.responsibilities.map((r, idx) => {
                    if (
                        !r.projectName &&
                        !r.projectDuration &&
                        !r.responsibility
                    )
                        return null;

                    return (
                        <li key={idx} className="flex gap-x-2 ml-2 mt-1">
                            <span className="font-extrabold text-md">•</span>
                            <div id={item.companyName}>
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
            </ul> */}
        </div>
    );
};
