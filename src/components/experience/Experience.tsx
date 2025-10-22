import { useState, type FC } from "react";
import type { IExperience } from "../../types";
import { ExperienceItem } from "./ExperienceItem";
import { EditExperience } from "./EditExperience";

interface Props {
    description: IExperience[];
}

export const Experience: FC<Props> = ({ description }) => {
    const [editing, setEditing] = useState(false);

    const openEditing = () => {
        setEditing(true);
    };

    const closeEditing = () => {
        setEditing(false);
    };

    return (
        <div className="font-medium text-xs flex-4/5 whitespace-pre-line text-justify pt-1">
            {editing ? (
                <EditExperience
                    jobs={description}
                    closeEditing={closeEditing}
                />
            ) : (
                <div className="cursor-pointer" onClick={openEditing}>
                    {description.map((job: IExperience, idx) => {
                        return (
                            <ExperienceItem
                                key={job.companyName + idx}
                                job={job}
                            />
                        );
                    })}
                </div>
            )}
        </div>
    );
};
