import { Header } from "./components/Header";
import { Paragraph } from "./components/Paragraph";
import { useThemeColor } from "./hooks/useThemeColor";

import userPhoto from "./assets/my-photo.png";

const sectionsProps = {
    header: {
        name: "Oleksii Skrebtsov",
        jobTitle: "Frontend developer",
        clarification: "(React, Next)",
        userPhoto,
    },
    paragraphs: [
        {
            title: "SUMMARY",
            description:
                "Frontend developer with 4 more years of experience working with React and Next.js. I build responsive and user-friendly web applications. I like working in a team and always focus on results. Looking for a position in a product company where my skills can help the business grow.",
        },
    ],
};

export const App = () => {
    const { themeColor } = useThemeColor();

    return (
        <div
            className="max-w-6xl mx-auto bg-[var(--theme-color)]"
            style={{ "--theme-color": themeColor } as React.CSSProperties}
        >
            <Header header={sectionsProps.header} />
            <div className="px-0.5 pb-0.5">
                {sectionsProps.paragraphs.map((p, idx) => {
                    return (
                        <Paragraph
                            key={p.title}
                            title={p.title}
                            description={p.description}
                            sectionClassName={idx === 0 ? "pt-10" : ""}
                            isDivider={
                                idx !== sectionsProps.paragraphs.length - 1
                            }
                        />
                    );
                })}
            </div>
        </div>
    );
};
