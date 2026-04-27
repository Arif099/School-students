// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

const school = {
  name: 'Example School',
  location: 'Example City',
  establishedYear: 1999,
};

school.students = [];

function addStudent(studentName, studentAge, studentGrade) {
  const student = {
    name: studentName,
    age: studentAge,
    grade: studentGrade,
  };
  school.students.push(student);
}

addStudent('Alice', 15, 9);
addStudent('Bob', 16, 10);
addStudent('Carol', 17, 11);

function printStudents() {
  for (let student of school.students) {
    console.log(
      `Name: ${student.name}, Age: ${student.age}, Grade: ${student.grade}`
    );
  }
}

printStudents();
