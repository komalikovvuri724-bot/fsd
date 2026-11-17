// Initial student data
const students = [
    { id: 1, name: "Ravi", age: 20 },
    { id: 2, name: "Anil", age: 19 },
    { id: 3, name: "Karthik", age: 21 }
];


// CREATE
const newStudent = {
    id: 4,
    name: "Suresh",
    age: 23
};

students.push(newStudent);

console.log("All students:", students);


// READ
const studentIdToRead = 2;

const studentToRead = students.find(
    student => student.id === studentIdToRead
);

if (studentToRead) {
    console.log(
        `Student with ID ${studentIdToRead} is found:`,
        studentToRead
    );
} else {
    console.log(
        `Student with ID ${studentIdToRead} not found`
    );
}


// UPDATE
const studentIdToUpdate = 3;

const updatedStudentData = {
    name: "Karthik Kumar",
    age: 22
};

const studentIndexToUpdate = students.findIndex(
    student => student.id === studentIdToUpdate
);

if (studentIndexToUpdate !== -1) {

    students[studentIndexToUpdate] = {
        ...students[studentIndexToUpdate],
        ...updatedStudentData
    };

    console.log(
        `Student with ID ${studentIdToUpdate} updated:`,
        students[studentIndexToUpdate]
    );

} else {
    console.log(
        `Student with ID ${studentIdToUpdate} not found`
    );
}


// DELETE
const studentIdToDelete = 2;

const studentIndexToDelete = students.findIndex(
    student => student.id === studentIdToDelete
);

if (studentIndexToDelete !== -1) {

    const deletedStudent = students.splice(
        studentIndexToDelete,
        1
    );

    console.log(
        `Student with ID ${studentIdToDelete} deleted:`,
        deletedStudent[0]
    );

} else {
    console.log(
        `Student with ID ${studentIdToDelete} not found`
    );
}


// FINAL OUTPUT
console.log("Final students:", students);