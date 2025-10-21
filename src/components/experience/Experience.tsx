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

    // TODO: сейчас просто закрывает модалку добавления. Это лишнее поскольку сохранения уже в сторе.
    // Можно удалить и убрать кнопку Save

    // TODO: создать возможность редактировать И удалять существующие работы (проекты)
    // исправить PDF сохранение!!!

    // TODO: contacts form сделать!!!

    return (
        <div className="font-medium text-xs flex-4/5 whitespace-pre-line text-justify">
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
