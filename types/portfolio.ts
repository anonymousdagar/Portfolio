export type TechCategory="Microsoft 365"|"Frontend"|"Cloud"|"Data Engineering"|"Machine Learning"|"Backend";
export interface Technology{id:string;name:string;category:TechCategory;shortDescription:string}
export type ProjectStatus="Professional"|"Personal / Learning"|"Academic"|"Learning";
export interface Project{slug:string;title:string;shortDescription:string;overview:string;technologies:string[];category:string;role?:string;challenge?:string;solution?:string;keyFeatures:string[];architecture?:string[];outcome?:string;status:ProjectStatus;liveUrl?:string;githubUrl?:string;caseStudyUrl?:string;featured?:boolean;metrics?:{label:string;value:string}[]}
