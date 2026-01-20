var students = {
    "student1": { name: "Arun Kumar", id: "ST101", dept: "Computer Science" },
    "student2": { name: "Divya R", id: "ST102", dept: "Information Technology" },
    "student3": { name: "Karthik S", id: "ST103", dept: "Computer Science" },
    "student4": { name: "Meena L", id: "ST104", dept: "Electronics" },
    "student5": { name: "Rohit M", id: "ST105", dept: "Mechanical" },
    "student6": { name: "Anitha P", id: "ST106", dept: "Civil" },
    "student7": { name: "Suresh K", id: "ST107", dept: "Computer Science" },
    "student8": { name: "Priya N", id: "ST108", dept: "Information Technology" },
    "student9": { name: "Vikram J", id: "ST109", dept: "Electronics" },
    "student10": { name: "Neha S", id: "ST110", dept: "Computer Science" }
};

var passwords = {
    "student1": "Stu@1234",
    "student2": "Learn#2024",
    "student3": "Portal@321",
    "student4": "Login$456",
    "student5": "Study@789",
    "student6": "User#101",
    "student7": "Secure@111",
    "student8": "Access#222",
    "student9": "College@333",
    "student10": "Intern@444"
};

function login() {
    var username = document.getElementById("username").value;
    var password = document.getElementById("password").value;
    var message = document.getElementById("message");

    if (passwords[username] === password) {
        document.getElementById("loginPage").style.display = "none";
        document.getElementById("dashboard").style.display = "block";

        document.getElementById("name").innerText = students[username].name;
        document.getElementById("sid").innerText = students[username].id;
        document.getElementById("dept").innerText = students[username].dept;
    } else {
        message.innerText = "❌ Invalid username or password";
    }
}

function logout() {
    document.getElementById("dashboard").style.display = "none";
    document.getElementById("loginPage").style.display = "flex";
}

function togglePassword() {
    var pass = document.getElementById("password");
    pass.type = pass.type === "password" ? "text" : "password";
}

function toggleDark() {
    document.body.classList.toggle("dark");
}
