import { Injectable, Service } from '@angular/core';
import { Employee } from "../models/employee.model"
@Injectable({providedIn:'root'})
export class EmployeeService {
    locked = false
    isAdmin = false


    EMPLOYEES:Employee[]=[
        {
          ID:1,
          Name:"faiza",
          email:"faiza@gmail.com",
          Department:"HR",
          Designation:"Teacher",
          Status:"Active"
        },
        {
           ID:2,
          Name:"Ali",
          email:"ALi@gmail.com",
          Department:"Engineering",
          Designation:"Teacher2",
          Status:"Active"
        },
        {
           ID:3,
          Name:"Ahmad",
          email:"Ahmad@gmail.com",
          Department:"Design",
          Designation:"Teacher3",
          Status:"Active"
        },
        {
           ID:4,
          Name:"zeeshan",
          email:"zeeshan@gmail.com",
          Department:"QA",
          Designation:"Teacher4",
          Status:"Active"
        }
      ] 
      getAll():Employee[]{
        return this.EMPLOYEES
      }

      getByID(id:number): Employee | undefined {
        return this.EMPLOYEES.find(emp=>emp.ID === id);
      }

      add(employee:Employee){
        const nextId = Math.max(0, ...this.EMPLOYEES.map(e => e.ID)) + 1
        this.EMPLOYEES = [...this.EMPLOYEES, { ...employee, ID: nextId }]
      }

      delete(id:number):void{
        this.EMPLOYEES = this.EMPLOYEES.filter(emp=>emp.ID!=id)
      }
      toggleStatus(id:number):void{
        const employee = this.getByID(id);
        if(employee){
            employee.Status = employee.Status === 'Active' ? 'Inactive' : 'Active'
        }
      }
    
}
