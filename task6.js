//  Task 1 - Find the Highest Salary

let employees=[
    {name: "chandra",id:101,salary:30000},
    {name: "sekhar",id:102,salary:60000},
    {name: "kumar",id:103,salary:45000},
];

let highestsalary=employees.reduce((prev, current) =>{
    if(prev.salary>current.salary){
        return prev;
    }
    return current;
});
console.log(`Highest Salary : ${highestsalary.salary}`);
console.log(`Employee Name : ${highestsalary.name}`);


console.log("----------------------------------------------------");

//  Task 2 - Find Employee by ID

let employeeId=101;
let employee=employees.find((emp) => emp.id===employeeId);
if(employee){
    console.log(`Employee ID : ${employee.id}`);
    console.log(`Employee Name : ${employee.name}`);
    console.log(`Employee Salary : ${employee.salary}`);
}else{
    console.log(`Employee with ID ${employeeId} not found.`);
}

console.log("----------------------------------------------------");

//  Task 3 - Calculate Salary with Bonus

let bonus=5000;
let calculatebonus=employees.forEach((emp) => {
    let totalSalary=emp.salary+bonus;
    console.log(`Employee Name : ${emp.name}`);
    console.log(`Total Salary with Bonus : ${totalSalary}`);

});

console.log("----------------------------------------------------");


//  Task 4 - Experience Check 

let employeeExperience=[
    {name: "chandra",experience:2},
    {name: "sekhar",experience:5},
    {name: "kumar",experience:7},
];
let experiencedEmployees=employeeExperience.forEach((emp)=>{
    if(emp.experience>=5){
           console.log(emp.name + " - Senior Employee");
    }
    else {
        console.log(emp.name + " - Junior Employee");
    }

});

console.log("----------------------------------------------------");


// Task 5 - Display Only Employee Names

let employeenames=employees.forEach((emp)=>{
    console.log(emp.name);

});


console.log("----------------------------------------------------");


//  Task 6 - Display Employee IDs

let employeeIds=employees.forEach((emp)=>{
    console.log(emp.id);
});

console.log("----------------------------------------------------");

// Task 7 - Find Total Salary

let totalSalary=employees.reduce((total, emp)=>{
    return total + emp.salary;
},0);
console.log(`Total Salary of all Employees : ${totalSalary}`);  

console.log("----------------------------------------------------");


// Task 8 - Employees Earning More Than ₹40,000

let highEarningEmployees=employees.filter((emp)=>{
    if(emp.salary>40000){
        console.log(`Employee Name : ${emp.name}`);
    }
});

console.log("----------------------------------------------------");

//  Task 9 - Increase Salary

let increasesalary=employees.map((emp)=>{
    emp.salary+=5000;
    console.log(`${emp.name} : ${emp.salary}`);
});

console.log("----------------------------------------------------");


// Task 10 - Employee Report

let employeeReport=employees.forEach((emp)=>{
    console.log(`Employee ID : ${emp.id}`);
    console.log(`Employee Name : ${emp.name}`);
    console.log(`Employee Salary : ${emp.salary}`);
    console.log("-----------------------------");
});


console.log("----------------------------------------------------");


//  Challenge Task

// Employee Array


let employeeList = [
    {
        name: "Chandra",
        id: 101,
        salary: 30000
    },
    {
        name: "Sekhar",
        id: 102,
        salary: 60000
    },
    {
        name: "Kumar",
        id: 103,
        salary: 45000
    }
];



// Total Number of Employees


console.log("Total Employees : " + employeeList.length);

console.log("----------------------------------------------------");



// Highest Salary


let highestSalaryEmployee = employeeList.reduce((previousEmployee, currentEmployee) => {

    if (previousEmployee.salary > currentEmployee.salary) {
        return previousEmployee;
    }

    return currentEmployee;

});

console.log("Highest Salary : " + highestSalaryEmployee.salary);

console.log("----------------------------------------------------");



// Lowest Salary


let lowestSalaryEmployee = employeeList.reduce((previousEmployee, currentEmployee) => {

    if (previousEmployee.salary < currentEmployee.salary) {
        return previousEmployee;
    }

    return currentEmployee;

});

console.log("Lowest Salary : " + lowestSalaryEmployee.salary);

console.log("----------------------------------------------------");



// Total Salary of All Employees


let totalEmployeeSalary = employeeList.reduce((total, currentEmployee) => {

    return total + currentEmployee.salary;

}, 0);

console.log("Total Salary : " + totalEmployeeSalary);

console.log("----------------------------------------------------");



// Employee Earning Highest Salary


console.log("Employee with Highest Salary");
console.log("Employee Name   : " + highestSalaryEmployee.name);
console.log("Employee ID     : " + highestSalaryEmployee.id);
console.log("Employee Salary : " + highestSalaryEmployee.salary);

console.log("----------------------------------------------------");



//Employee Earning Lowest Salary


console.log("Employee with Lowest Salary");
console.log("Employee Name   : " + lowestSalaryEmployee.name);
console.log("Employee ID     : " + lowestSalaryEmployee.id);
console.log("Employee Salary : " + lowestSalaryEmployee.salary);

console.log("----------------------------------------------------");



// Employees Earning More Than ₹40,000.


let employeesAbove40000 = employeeList.filter((currentEmployee) => {

    return currentEmployee.salary > 40000;

});

employeesAbove40000.forEach((currentEmployee) => {

    console.log("Employee Name   : " + currentEmployee.name);
    console.log("Employee ID     : " + currentEmployee.id);
    console.log("Employee Salary : " + currentEmployee.salary);
    console.log("--------------------------");

});

console.log("----------------------------------------------------");



// Search Employee by ID


let searchEmployeeId = 102;

let foundEmployee = employeeList.find((currentEmployee) => {

    return currentEmployee.id === searchEmployeeId;

});

if (foundEmployee) {

    console.log("Employee Found");
    console.log("Employee Name   : " + foundEmployee.name);
    console.log("Employee ID     : " + foundEmployee.id);
    console.log("Employee Salary : " + foundEmployee.salary);

} else {

    console.log("Employee Not Found");

}

console.log("----------------------------------------------------");



// Add ₹5,000 Bonus


let bonusAmount = 5000;

employeeList.forEach((currentEmployee) => {

    let newSalary = currentEmployee.salary + bonusAmount;

    console.log("Employee Name : " + currentEmployee.name);
    console.log("Old Salary    : " + currentEmployee.salary);
    console.log("New Salary    : " + newSalary);
    console.log("--------------------------");

});

console.log("----------------------------------------------------");



// Professional Employee Report


employeeList.forEach((currentEmployee) => {
    console.log(`Employee ID : ${currentEmployee.id}`);
    console.log(`Employee Name : ${currentEmployee.name}`);
    console.log(`Employee Salary : ${currentEmployee.salary}`);
    console.log("-----------------------------");
});
