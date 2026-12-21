export interface Employee {
    ID:number,
    Name:string,
    email:string,
    Department:string,
    Designation:string,
    PhoneNo?:string,
    skills?:string[],
    Status:'Active'|'Inactive',
    selected?:boolean
}