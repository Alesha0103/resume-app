import { Header } from "./components/Header";
import { Paragraph } from "./components/Paragraph";

import userPhoto from "./assets/my-photo.png";
import { useGeneralStore } from "./store/general";
import { cn } from "./utils";

const sectionsProps = {
    header: {
        name: "Oleksii Skrebtsov",
        jobTitle: "Frontend developer",
        clarification: "(React, Next)",
        userPhoto,
    },
    paragraphs: [
        {
            id: "summary",
            title: "SUMMARY",
            description:
                "Frontend developer with 4 more years of experience working with React and Next.js. I build responsive and user-friendly web applications. I like working in a team and always focus on results. Looking for a position in a product company where my skills can help the business grow.",
        },
        {
            id: "skills",
            title: "SKILLS",
            description:
                "React, Next, Hooks, Typescript, HTML, Webpack, Vite, \nCSS/SCSS, ClassNames, Tailwind, Styled Component, Shadcn, \nRedux Toolkit, Redux+Thunk, Mobx, Zustand, TanStack Query, \nGit, Npm/Yarn, Postman, Jira, GitHub, GitLab, Bitbucket, \nRestAPI, Webpack/Vite, Firebase Messaging",
        },
        {
            id: "education",
            title: "EDUCATION",
            description:
                "Master’s Degree, Zaporizhzhia National Technical University \nMajor: Transport Technologies (2013–2019)",
        },
        {
            id: "languages",
            title: "LANGUAGES",
            description:
                "Ukrainian: Native \nRussian: Native \nEnglish: Intermediate",
        },
        {
            id: "about",
            title: "ABOUT ME",
            description:
                "Frontend developer with 4 years of experience. I enjoy building clean and modern interfaces. I believe teamwork, attention to detail, and a willingness to learn are key to a great project. In my free time, I do powerlifting, play guitar, and spend time with family and friends.",
        },
        {
            id: "contacts",
            title: "CONTACTS",
            description: `
                [
                    {
                        "resource": "Email",
                        "contact": "alex.skrebtsov1213@gmail.com"
                    },
                    {
                        "resource": "Telegram",
                        "contact": "https://t.me/RicardoMilos1213"
                    },
                    {
                        "resource": "Linkedin",
                        "contact": "https://www.linkedin.com/in/oleksii-skrebtsov-8ba3a6219/"
                    }
                ]
            `,
        },
    ],
};

export const App = () => {
    const { themeColor } = useGeneralStore();

    return (
        <div
            className="a4-page mx-auto bg-[var(--theme-color)]"
            style={{ "--theme-color": themeColor } as React.CSSProperties}
        >
            <Header header={sectionsProps.header} />
            <div className="px-0.5 pb-0.5">
                {sectionsProps.paragraphs.map((p, idx) => {
                    return (
                        <Paragraph
                            key={p.id}
                            paragraph={p}
                            sectionClassName={cn(
                                idx === 0 && "pt-10",
                                idx === sectionsProps.paragraphs.length - 1 &&
                                    "pb-10"
                            )}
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
