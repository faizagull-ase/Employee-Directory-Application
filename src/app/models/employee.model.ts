export interface Employee {
    ID:number,
    Name:string,
    email:string,
    Department:string,
    Designation:string,
    PhoneNo?:string,
    Status:'Active'|'Inactive',
    selected?:boolean
}