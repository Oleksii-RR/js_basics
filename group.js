const employees = [
    {
        name: "Іван Петренко",
        department: "IT",
        salary: 45000
    },
    {
        name: "Марія Коваленко",
        department: "HR",
        salary: 32000
    },
    {
        name: "Олександр Шевченко",
        department: "IT",
        salary: 51000
    },
    {
        name: "Анна Бондар",
        department: "Marketing",
        salary: 38000
    },
    {
        name: "Дмитро Мельник",
        department: "Sales",
        salary: 41000
    },
    {
        name: "Софія Ткаченко",
        department: "HR",
        salary: 35000
    },
    {
        name: "Андрій Лисенко",
        department: "IT",
        salary: 60000
    },
    {
        name: "Катерина Савченко",
        department: "Marketing",
        salary: 39000
    },
    {
        name: "Максим Романюк",
        department: "Sales",
        salary: 43000
    },
    {
        name: "Юлія Гнатюк",
        department: "Finance",
        salary: 47000
    },
    {
        name: "Владислав Кравець",
        department: "Finance",
        salary: 52000
    },
    {
        name: "Наталія Олійник",
        department: "IT",
        salary: 65000
    }
];

const printEmployees = (header, employees) => {
    console.log(`\n${header}\n`)

    for (const employee of employees) {
        console.log(`Ім'я та прізвище: ${employee.name}`);
        console.log(`Відділ: ${employee.department}`);
        console.log(`Зарплатня: ${employee.salary}`);
        console.log("-----------------------------");
    }
}

const groupByDepartment = (employees) => {
    const groupedEmployees = {}

    for (const employee of employees) {

        if (!groupedEmployees[employee.department]) {
            groupedEmployees[employee.department] = []
        }

        groupedEmployees[employee.department].push(employee.name)
    }

    return groupedEmployees
}

printEmployees("===== ВСІ СПІВРОБІТНИКИ ====", employees)
const groupedEmployees = groupByDepartment(employees)
console.log("\n===== ЗГРУПОВАНІ ПРАЦІВНИКИ =====\n")
console.log(groupedEmployees)