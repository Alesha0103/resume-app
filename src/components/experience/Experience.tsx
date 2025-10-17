import { useCallback, useState, type FC } from "react";
import type { IExperience } from "../../types";
import { ExperienceItem } from "./ExperienceItem";
import { EditExperience } from "./EditExperience";

interface Props {
    description: IExperience[];
}

export const Experience: FC<Props> = ({ description }) => {
    const [editing, setEditing] = useState(false);

    const openEditing = useCallback(() => {
        setEditing(true);
    }, []);

    const saveChanges = useCallback(() => {
        setEditing(false);
    }, []);

    const cancelChanges = useCallback(() => {
        setEditing(false);
    }, []);

    return (
        <div className="font-medium text-xs flex-4/5 whitespace-pre-line text-justify">
            {editing ? (
                <EditExperience
                    experience={description}
                    saveChanges={saveChanges}
                    cancelChanges={cancelChanges}
                />
            ) : (
                <div className="cursor-pointer" onClick={openEditing}>
                    {description.map((exp: IExperience) => {
                        return (
                            <ExperienceItem
                                key={exp.companyName}
                                experience={exp}
                            />
                        );
                    })}
                </div>
            )}
        </div>
    );
};
