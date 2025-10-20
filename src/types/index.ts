import { ParagraphId } from "../enums";

export interface IProject {
    id: string;
    projectName?: string;
    projectDuration?: string;
    responsibility: string;
}

export interface IExperience {
    id: string;
    companyName: string;
    workDuration: string;
    responsibilities: IProject[];
}

export interface IHeader {
    name: string;
    jobTitle: string;
    clarification?: string;
    userPhoto?: string;
}

export interface IContact {
    resource: string;
    contact: string;
}

export interface IParagraph {
    id: ParagraphId;
    title: string;
    description: string | IContact[] | IExperience[];
}

export interface IResumeData {
    header: IHeader;
    paragraphs: IParagraph[];
}

export interface AddJobForm {
    companyName: string;
    workDuration: string;
    responsibilities: IProject[] | null;
}
