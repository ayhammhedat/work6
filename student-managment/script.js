let students = [
  { id: 1, name: "Ahmad", grade: 85, age: 20 },
  { id: 2, name: "Sara", grade: 92, age: 21 },
  { id: 3, name: "Omar", grade: 58, age: 19 },
  { id: 4, name: "Lina", grade: 74, age: 22 }
];

function printStudents(studentList) {
  console.log("Student List");

  for (let i = 0; i < studentList.length; i++) {
    console.log(
      "ID: " + studentList[i].id +
      ", Name: " + studentList[i].name +
      ", Grade: " + studentList[i].grade +
      ", Age: " + studentList[i].age
    );
  }
}

function addStudent(id, name, grade, age) {
  let newStudent = {
    id: id,
    name: name,
    grade: grade,
    age: age
  };

  students.push(newStudent);
  console.log("Student added successfully: " + name);
}

function findStudentByName(name) {
  for (let i = 0; i < students.length; i++) {
    if (students[i].name.toLowerCase() === name.toLowerCase()) {
      return students[i];
    }
  }

  return null;
}

function getAverageGrade() {
  let total = 0;

  for (let i = 0; i < students.length; i++) {
    total += students[i].grade;
  }

  return total / students.length;
}

function printPassedStudents() {
  console.log("----- Passed Students -----");

  for (let i = 0; i < students.length; i++) {
    if (students[i].grade >= 60) {
      console.log(students[i].name + " passed");
    }
  }
}

function printFailedStudents() {
  console.log("----- Failed Students -----");

  for (let i = 0; i < students.length; i++) {
    if (students[i].grade < 60) {
      console.log(students[i].name + " failed");
    }
  }
}

function countStudentsRecursive(index) {
  if (index === students.length) {
    return 0;
  }

  return 1 + countStudentsRecursive(index + 1);
}

printStudents(students);

addStudent(5, "Yousef", 88, 20);

console.log(" ");

printStudents(students);

console.log(" ");

let foundStudent = findStudentByName("Sara");
if (foundStudent !== null) {
  console.log("Student found: " + foundStudent.name + ", Grade: " + foundStudent.grade);
} else {
  console.log("Student not found");
}

console.log("Average Grade: " + getAverageGrade());

printPassedStudents();
printFailedStudents();

console.log("Total number of students using recursion: " + countStudentsRecursive(0));