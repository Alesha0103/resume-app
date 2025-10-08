import type { FC } from "react";
import UserImg from "../assets/my-photo.png";

interface Props {
    name?: string;
    jobTitle?: string;
    clarification?: string;
    userPhoto?: string;
}

export const Header: FC<Props> = ({
    name = "Oleksii Skrebtsov",
    jobTitle = "Frontend developer",
    clarification = "(React, Next)",
    userPhoto = UserImg,
}) => {
    return (
        <section className="flex justify-around items-center p-10">
            <div className="text-center text-slate-200">
                <h1 className="text-4xl font-bold">{name}</h1>
                <div className="mt-2">
                    <span className="text-2xl font-semibold mt-6">
                        {jobTitle}
                    </span>{" "}
                    <br />
                    <span className="text-2xl font-semibold">
                        {clarification}
                    </span>
                </div>
            </div>
            <div>
                <img src={userPhoto} alt="user" className="rounded-full h-40" />
            </div>
        </section>
    );
};
