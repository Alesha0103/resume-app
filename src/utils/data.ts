import { ParagraphId } from "../enums";
import type { IResumeData } from "../types";
import { v4 as uuidv4 } from "uuid";

export const data: IResumeData = {
    header: {
        name: "Oleksii Skrebtsov",
        jobTitle: "Frontend developer",
        clarification: "(React, Next)",
        userPhoto: "",
    },
    paragraphs: [
        {
            id: ParagraphId.SUMMARY,
            title: "SUMMARY",
            description:
                "Frontend developer with 4 more years of experience working with React and Next.js. I build responsive and user-friendly web applications. I like working in a team and always focus on results. Looking for a position in a product company where my skills can help the business grow.",
        },
        {
            id: ParagraphId.SKILLS,
            title: "SKILLS",
            description:
                "React, Next, Hooks, Typescript, HTML, Webpack, Vite, \nCSS/SCSS, ClassNames, Tailwind, Styled Component, Shadcn, \nRedux Toolkit, Redux+Thunk, Mobx, Zustand, TanStack Query, \nGit, Npm/Yarn, Postman, Jira, GitHub, GitLab, Bitbucket, \nRestAPI, Webpack/Vite, Firebase Messaging",
        },
        {
            id: ParagraphId.EXPERIENCE,
            title: "EXPERIENCE",
            description: [
                {
                    id: uuidv4(),
                    companyName: "Freelance",
                    workDuration: "(November 2020 – March 2021)",
                    responsibilities: [
                        {
                            id: uuidv4(),
                            responsibility:
                                "Created a responsive widget for advertising.",
                        },
                        {
                            id: uuidv4(),
                            responsibility:
                                "Built a website for a tourism company in Ukraine: layout, responsive design, booking form setup.",
                        },
                    ],
                },
                // {
                //     id: uuidv4(),
                //     companyName: "React trainee / Computools",
                //     workDuration: "(May 2021 – July 2021)",
                //     responsibilities: [
                //         {
                //             id: uuidv4(),
                //             responsibility:
                //                 "Developed frontend part of an online store. Weekly calls with a mentor and code reviews",
                //         },
                //     ],
                // },
                // {
                //     id: uuidv4(),
                //     companyName: "React developer / Computools",
                //     workDuration: "(July 2021 – August 2025)",
                //     responsibilities: [
                //         {
                //             id: uuidv4(),
                //             projectName: "WebWallet",
                //             projectDuration: "(October 2021 – June 2024)",
                //             responsibility:
                //                 "Developed a payment web application. Solved Git conflicts, reviewed pull requests, fixed bugs in the app and on client websites.",
                //         },
                //         {
                //             id: uuidv4(),
                //             projectName: "InternalAuth",
                //             projectDuration: "(June 2024)",
                //             responsibility:
                //                 "developed an authentication for an existing client site.",
                //         },
                //         {
                //             id: uuidv4(),
                //             projectName: "BookingRoom",
                //             projectDuration: "(September 2024 – October 2024)",
                //             responsibility:
                //                 "Developed the booking section of a hotel site. Implemented a calendar for room availability, room info pages, booking and payment forms.",
                //         },
                //         {
                //             id: uuidv4(),
                //             projectName: "WiseDepth",
                //             projectDuration: "(October 2024 – August 2025)",
                //             responsibility:
                //                 "Developed an admin panel for managing users, admins, product cards, and payment tables. Created the main product website. Worked closely with backend developer and designer.",
                //         },
                //         {
                //             id: uuidv4(),
                //             responsibility:
                //                 "Solved Git conflicts, reviewed PRs, fixed bugs.",
                //         },
                //     ],
                // },
            ],
        },
        {
            id: ParagraphId.EDUCATION,
            title: "EDUCATION",
            description:
                "Master’s Degree, Zaporizhzhia National Technical University \nMajor: Transport Technologies (2013–2019)",
        },
        {
            id: ParagraphId.LANGUAGES,
            title: "LANGUAGES",
            description:
                "Ukrainian: Native \nRussian: Native \nEnglish: Intermediate",
        },
        {
            id: ParagraphId.ABOUT,
            title: "ABOUT ME",
            description:
                "Frontend developer with 4 years of experience. I enjoy building clean and modern interfaces. I believe teamwork, attention to detail, and a willingness to learn are key to a great project. In my free time, I do powerlifting, play guitar, and spend time with family and friends.",
        },
        {
            id: ParagraphId.CONTACTS,
            title: "CONTACTS",
            description: [
                {
                    resource: "Email",
                    contact: "alex.skrebtsov1213@gmail.com",
                },
                {
                    resource: "Telegram",
                    contact: "https://t.me/RicardoMilos1213",
                },
                {
                    resource: "Linkedin",
                    contact:
                        "https://www.linkedin.com/in/oleksii-skrebtsov-8ba3a6219/",
                },
            ],
        },
    ],
};
