interface Employee {
  name: string;
  salary: number;
}

const employees: Employee[] = [
  { name: "Anna", salary: 1500 },
  { name: "John", salary: 1800 },
  { name: "Kate", salary: 2000 },
];

function getSalaries(list: Employee[]): number[] {
  return list.map((emp) => emp.salary);
}

console.log(getSalaries(employees));
