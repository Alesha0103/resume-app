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

export interface IParagraph {
    id: string;
    title: string;
    description: string | IContact[] | IExperience[];
}
