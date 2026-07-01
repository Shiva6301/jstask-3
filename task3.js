/*let age = Number(prompt("enter employ age"))
let id = confirm("is id avaliable")
let attendance = Number(prompt("enter attenance"))
if(age>=18 && id && attendance>=75){
console.log("Acces granted");
}else{
    console.log("acess denied");
}*/


// Task 2

/*let marks = Number(prompt("student marks"))
if(marks<=100 && marks >= 90){
    console.log("A+");
} else if(marks>=80 && marks<=89){
console.log("A")
} else if(marks>=70 && marks<=79){
    console.log("B")
    }else if(marks>=60 && marks<=69){
     console.log("B")
}else{
    console.log("fail")
}*/


// Tasl 3

/*let balance = 5000;Number(prompt("enter current balance"))
let withdraw = Number(prompt("Enter withdraw amount"))
if (withdraw<=balance && withdraw % 100 === 0){
    balance = balance-withdraw;
    console.log("Transaction Succesfull")
    console.log("Remaining Blanace:",+ balance)
}else{
    console.log("Transaction Failed")
}*/


// Task 4

/*let menu = Number(prompt("enter your menu number"))
switch(menu){
    case 1: console.log("pizza")
    break;
    case 2: console.log("burger")
    break;
    case 3: console,log("shawarma")
    break;
    case 4: console.log("Biryani")
    break;
    case 5: console.log("juice")
    break;
    

    default: console.log("check your menu number")
} */


    // Task 5

    /*let purchase = Number(prompt("emter purchase amount"))
    let user = "premium";
    if(purchase>5000 && user){
       let discount = (purchase*0.2)
       let finalprice = purchase-discount;
        console.log("orginal price:",purchase);
        console.log("Discount:", discount)
        console.log("Final price:", finalprice);
    } else {
        discount = (purchase*0.1)
        finalprice = (purchase-discount)
        console.log("orginal price:",purchase);
        console.log("Discount:", discount)
        console.log("Final price:", finalprice);

    }*/


        // task 6

        /*let day = 30;
        for(day=1; day<=30; day++){
            console.log("day:",day,"present");
        }*/


            // Task 7


           /* let i = 100;
            for(i=1; i<=100; i++){
                if(i % 2 === 0){
                console.log(i)
                }
    
            }*/

                //  Task 8


 /*let mobile = prompt("Enter Mobile Number:");
   if (
    mobile.length === 10 &&
    (mobile.startsWith("6") ||
     mobile.startsWith("7") ||
     mobile.startsWith("8") ||
     mobile.startsWith("9"))
) {
    console.log("Valid Mobile Number");
} else {
    console.log("Invalid Mobile Number");
}*/


// Task 9

/*let cart = ["milk","Bread","Egg","Rice","oil"]
console.log(cart[0]);
console.log(cart[4]);
console.log(cart);*/


// TASK 10

/*let employ ={
    name : "shivasai",
    salary : 28000,
    department : "softwareEnginer",
    expereinc : "fresher"
}
console.log("Employ Name:",employ.name);
console.log("Department:",employ.department);
console.log("Experience:",employ.experience);*/

// Task 11

/*let name = prompt("enter your name");
let id = prompt("enter id");
let department = prompt("enter department");

console.log(`welcome ${name}`);
console.log(`your employ id is ${id}`);
console.log(`department ${department}`);*/

// Task 12


/*let name = prompt("enter name")
let age = prompt("age");
let termsaccept = confirm("do you accept terms ?");
if(termsaccept){
    alert("registered succesfully");
    console.log(name);
    console.log(age);
}else{
    alert("register cancelled")
}*/


// Task 13


/*let salary = 35000;
let increment = salary * 0.15;
let newsalary = salary + increment;
console.log("old salary:", salary);
console.log("Increment Amount:",increment);
console.log("New salary:", newsalary);*/


// Task 14

/*let burger = 150;
let pizza = 300;
let juice = 80;

let subtotal = burger+pizza+juice;
let gst = subtotal * 0.18;
let grandtotal = subtotal + gst;
console.log(burger);
console.log(pizza);
console.log(juice);
console.log("subtotal:", subtotal);
console.log("Gst:", gst);
console.log("Grand total:", grandtotal);*/

// Task 15
/*let employes = {
    rahul : "present",
    arun :  "absent",
    kamal : "present",
    priya : "present",
    Divya : "absent"
}
let presentcount = 0;
let absentcount = 0;
console.log("present employes")
for(let name in employes);{
if (employes[name]=== "present"){
    console.log(name);
    presentcount++
}
}
console.log("absent employes");
for (let name in employes){
    if(employes[name]=== "ßabsent");{
        console.log(name);
        absentcount++;
    }
}

console.log("total present:", presentcount);
console.log("total absent:",absentcount);*/



// MINI PROJECT //
/*let employees = [];

let choice;

do {
    choice = Number(prompt(
        "Employee Management System\n" +
        "1. Add Employee\n" +
        "2. View All Employees\n" +
        "3. Search Employee by ID\n" +
        "4. Calculate Salary with Bonus\n" +
        "5. Check Experience Level\n" +
        "6. Delete Employee\n" +
        "7. Exit\n\n" +
        "Enter your choice:"
    ));

    switch (choice) {

        case 1:
            let id = Number(prompt("Enter Employee ID:"));
            let name = prompt("Enter Employee Name:");
            let salary = Number(prompt("Enter Employee Salary:"));
            let experience = Number(prompt("Enter Employee Experience:"));

            let employee = {
                id: id,
                name: name,
                salary: salary,
                experience: experience
            };

            employees.push(employee);
            console.log("Employee Added Successfully");
            break;

        case 2:
            console.log("===== All Employees =====");

            for (let i = 0; i < employees.length; i++) {
                console.log(`
ID: ${employees[i].id}
Name: ${employees[i].name}
Salary: ${employees[i].salary}
Experience: ${employees[i].experience} years
`);
            }
            break;

        case 3:
            let searchId = Number(prompt("Enter Employee ID to Search:"));
            let found = false;

            for (let i = 0; i < employees.length; i++) {
                if (employees[i].id === searchId) {
                    console.log(`
Employee Found
ID: ${employees[i].id}
Name: ${employees[i].name}
Salary: ${employees[i].salary}
Experience: ${employees[i].experience} years
`);
                    found = true;
                    break;
                }
            }

            if (found === false) {
                console.log("Employee Not Found");
            }
            break;

        case 4:
            let bonusId = Number(prompt("Enter Employee ID:"));
            let bonus = Number(prompt("Enter Bonus Amount:"));
            let bonusFound = false;

            for (let i = 0; i < employees.length; i++) {
                if (employees[i].id === bonusId) {
                    let totalSalary = employees[i].salary + bonus;

                    console.log(`
Employee Name: ${employees[i].name}
Original Salary: ${employees[i].salary}
Bonus: ${bonus}
Total Salary: ${totalSalary}
`);
                    bonusFound = true;
                    break;
                }
            }

            if (bonusFound === false) {
                console.log("Employee Not Found");
            }
            break;

        case 5:
            let expId = Number(prompt("Enter Employee ID:"));
            let expFound = false;

            for (let i = 0; i < employees.length; i++) {
                if (employees[i].id === expId) {
                    if (employees[i].experience >= 5) {
                        console.log(`${employees[i].name} is Senior Employee`);
                    } else if (employees[i].experience >= 2) {
                        console.log(`⁠${employees[i].name} is Mid-Level Employee`);
                    } else {
                        console.log(`⁠${employees[i].name} is Junior Employee`);
                    }

                    expFound = true;
                    break;
                }
            }

            if (expFound === false) {
                console.log("Employee Not Found");
            }
            break;

        case 6:
            let deleteId = Number(prompt("Enter Employee ID to Delete:"));
            let deleteFound = false;

            for (let i = 0; i < employees.length; i++) {
                if (employees[i].id === deleteId) {
                    employees.splice(i, 1);
                    console.log("Employee Deleted Successfully");
                    deleteFound = true;
                    break;
                }
            }

            if (deleteFound === false) {
                console.log("Employee Not Found");
            }
            break;

        case 7:
            console.log("Exit Successfully");
            break;

        default:
            console.log("Invalid Choice");
    }

} while (choice !== 7);*/