**Objective:** Use JavaScript objects to create a school object and manipulate its properties.

## Steps

1. Create an object called `school` with the following properties: `name`, `location`, `establishedYear`. Set the values of these properties to any school name, location, and establishment year you'd like.

2. Add a new property to the `school` object called `students` and set its value to an empty array.

3. Create a function named `addStudent` that takes `studentName`, `studentAge`, and `studentGrade` as arguments. Within the function, create a new `student` object with the properties `name`, `age`, and `grade`, and set their values using the arguments passed. Push this new `student` object into the `school.students` array.

4. Call the `addStudent()` function three times with different sets of student information to add three new students to the `school.students` array.

5. Create a function named `printStudents` that logs the details of each student in the `school.students` array to the console. The output for each student should be formatted: `'Name: studentName, Age: studentAge, Grade: studentGrade'`.

6. Call the `printStudents()` function to display the student information.

When you run the code, you will see output similar to:

```
Name: Alice, Age: 15, Grade: 9
Name: Bob, Age: 16, Grade: 10
Name: Carol, Age: 17, Grade: 11
```

<details>
<summary>Full Code</summary>

```javascript
const school = {
  name: "Example School",
  location: "Example City",
  establishedYear: 1999
};

school.students = [];

function addStudent(studentName, studentAge, studentGrade) {
  const student = {
    name: studentName,
    age: studentAge,
    grade: studentGrade
  };
  school.students.push(student);
}

addStudent("Alice", 15, 9);
addStudent("Bob", 16, 10);
addStudent("Carol", 17, 11);

function printStudents() {
  for (let student of school.students) {
    console.log(`Name: ${student.name}, Age: ${student.age}, Grade: ${student.grade}`);
  }
}

printStudents();
```
</details>