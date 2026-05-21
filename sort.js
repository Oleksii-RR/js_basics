const students = [
    {
        name: "Іван Петренко",
        course: 2,
        gpa: 88
    },
    {
        name: "Марія Коваленко",
        course: 1,
        gpa: 95
    },
    {
        name: "Олександр Шевченко",
        course: 3,
        gpa: 81
    },
    {
        name: "Анна Бондар",
        course: 4,
        gpa: 90
    },
    {
        name: "Дмитро Мельник",
        course: 2,
        gpa: 76
    },
    {
        name: "Софія Ткаченко",
        course: 1,
        gpa: 98
    },
    {
        name: "Андрій Лисенко",
        course: 3,
        gpa: 84
    },
    {
        name: "Катерина Савченко",
        course: 4,
        gpa: 91
    },
    {
        name: "Максим Романюк",
        course: 2,
        gpa: 73
    },
    {
        name: "Юлія Гнатюк",
        course: 1,
        gpa: 87
    },
    {
        name: "Владислав Кравець",
        course: 3,
        gpa: 80
    },
    {
        name: "Наталія Олійник",
        course: 4,
        gpa: 93
    }
];

const printStudents = (header, students) => {
    console.log(`\n${header}\n`)

    for (const student of students) {
        console.log(`Ім'я та прізвище: ${student.name}`);
        console.log(`Курс: ${student.course}`);
        console.log(`Середній бал: ${student.gpa}`);
        console.log("-----------------------------");
    }
}

const sortAndExclude = (students) => {
    const bestStudents = []

    for (const student of students) {
        if (student.gpa > 85)
            bestStudents.push(student)
    }

    return bestStudents.sort((a, b) => a.gpa - b.gpa)
}


printStudents("===== ВСІ СТУДЕНТИ =====", students)
const bestStudents = sortAndExclude(students)
printStudents("===== НАЙКРАЩІ СТУДЕНТИ =====", bestStudents)