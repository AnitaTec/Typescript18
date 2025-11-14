interface Person {
  firstName: string;
  lastName: string;
}

interface Student extends Person {
  grade: number;
}

const student: Student = {
  firstName: "Anita",
  lastName: "Teclava",
  grade: 10,
};

function printStudent(student: Student): void {
  console.log(
    `Student: ${student.firstName} ${student.lastName}, Grade: ${student.grade}`
  );
}

printStudent(student);
