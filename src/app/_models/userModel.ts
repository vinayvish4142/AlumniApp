export enum UserType{
    ADMIN,USER
}
export interface userRegister{
    id:number;
    userName:string;
    name:string;
    phone:string;
    email:string;
    password:string;
    block:boolean;
    active:boolean;
    createdDate:string;
    userType:UserType;
}

export interface SideNavItem{
    title:string;
    link:string;
    icon:string;
}

