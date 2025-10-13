import type { ParagraphId } from "../enums";

export interface IContact {
    resource: string;
    contact: string;
}

export interface IResponsibility {
    projectName?: string;
    projectDuration?: string;
    responsibility: string;
}

export interface IExperience {
    companyName: string;
    workDuration: string;
    responsibilities: IResponsibility[];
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

export interface IResponsibility {
    projectName?: string;
    projectDuration?: string;
    responsibility: string;
    top?: boolean;
}

export interface IExperience {
    companyName: string;
    workDuration: string;
    responsibilities: IResponsibility[];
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
