let students = [
  { name: "Ali", grade: 90 },
  { name: "Vali", grade: 75 },
  { name: "Hasan", grade: 60 }
];
function ball(students) {
  return students
    .filter(student => student.grade > 80) 
    .map(student => student.name);
}
console.log(ball(students)); 
