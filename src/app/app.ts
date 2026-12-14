import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Employee } from './models/employee.model';
@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  employee:Employee[]=[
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
      Name:"faiza1",
      email:"faiza2@gmail.com",
      Department:"Engineering",
      Designation:"Teacher2",
      Status:"Active"
    },
    {
       ID:3,
      Name:"faiza3",
      email:"faiza3@gmail.com",
      Department:"Design",
      Designation:"Teacher3",
      Status:"Active"
    },
    {
       ID:4,
      Name:"faiza4",
      email:"faiza4@gmail.com",
      Department:"QA",
      Designation:"Teacher4",
      Status:"Active"
    },
    {
       ID:5,
      Name:"faiza5",
      email:"faiza5@gmail.com",
      Department:"Engineering",
      Designation:"Teacher5",
      Status:"Inactive"
    }
  ] 
}
