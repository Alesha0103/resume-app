import type { FC } from "react";

interface Header {
    name?: string;
    jobTitle?: string;
    clarification?: string;
    userPhoto?: string;
}

interface Props {
    header: Header;
}

export const Header: FC<Props> = ({ header }) => {
    const { name, jobTitle, clarification, userPhoto } = header;

    return (
        <section className="flex justify-around items-center p-6">
            <div className="text-center text-slate-200">
                <h1 className="text-2xl font-bold">{name}</h1>
                <div className="mt-2">
                    <span className="text-xl font-semibold mt-6">
                        {jobTitle}
                    </span>{" "}
                    <br />
                    <span className="text-xl font-semibold">
                        {clarification}
                    </span>
                </div>
            </div>
            <div>
                <img src={userPhoto} alt="user" className="rounded-full h-30" />
            </div>
        </section>
    );
};
