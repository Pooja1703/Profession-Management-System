
let employees = [];
let nextId = 1;

let nameInput = document.getElementById("name");
let professionInput = document.getElementById("profession");
let ageInput = document.getElementById("age");

let addUser = document.getElementById("addUser");
let message = document.getElementById("message");
let employeeList = document.getElementById("employeeList");
let count = document.getElementById("count");

addUser.addEventListener("click", function () {

    let name = nameInput.value.trim();
    let profession = professionInput.value.trim();
    let age = ageInput.value.trim();

    if (name === "" || profession === "" || age === "") {
        message.innerText = "Error: Please Make sure All the fields are filled before adding an employee!";
        message.style.color = "red";
        return;
    }

    let employee = {
        id: nextId++,
        name: name,
        profession: profession,
        age: age
    };

    employees.push(employee);

    message.innerText = "Success: Employee Added!";
    message.style.color = "green";

    nameInput.value = "";
    professionInput.value = "";
    ageInput.value = "";

    displayEmployees();
});

function displayEmployees() {

    employeeList.innerHTML = "";

    count.innerText = "You have " + employees.length + " Employees";

    employees.map(function (employee) {

        let div = document.createElement("div");

        div.className = "employee";

        div.innerHTML = `
            <span>${employee.id}.</span>
            <span>Name: ${employee.name}</span>
            <span>Profession: ${employee.profession}</span>
            <span>Age: ${employee.age}</span>
            <button onclick="deleteEmployee(${employee.id})">Delete User</button>
        `;

        employeeList.appendChild(div);
    });
}

function deleteEmployee(id) {

    employees = employees.filter(function (employee) {
        return employee.id !== id;
    });

    displayEmployees();
}
