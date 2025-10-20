import type { IExperience } from "../../types";

interface Props {
    item: IExperience;
}

export const EditedItem = ({ item }: Props) => {
    return (
        <div>
            <h3 className="font-bold">{item.companyName}</h3>
            <span className="text-[10px]">{item.workDuration}</span>
        </div>
    );
};
