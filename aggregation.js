const transactions = [
    {
        category: "Їжа",
        amount: 500
    },
    {
        category: "Транспорт",
        amount: 150
    },
    {
        category: "Їжа",
        amount: 700
    },
    {
        category: "Розваги",
        amount: 400
    },
    {
        category: "Транспорт",
        amount: 150
    },
    {
        category: "Комунальні",
        amount: 1200
    },
    {
        category: "Їжа",
        amount: 300
    },
    {
        category: "Розваги",
        amount: 250
    }
]

const printTransactions = (header, transactions) => {
    console.log(`\n${header}\n`)

    for (const transaction of transactions) {
        console.log(`Категорія: ${transaction.category}`)
        console.log(`Сума: ${transaction.amount}`)
        console.log("-----------------------------")
    }
}

const aggregateTransactions = (transactions) => {

    const aggregatedTransactions = {}

    for (const transaction of transactions) {

        if (!aggregatedTransactions[transaction.category]) {
            aggregatedTransactions[transaction.category] = 0
        }

        aggregatedTransactions[transaction.category] += transaction.amount
    }

    return aggregatedTransactions
}

printTransactions("===== ВСІ ТРАНЗАКЦІЇ =====", transactions)
const aggregatedTransactions = aggregateTransactions(transactions)
console.log("\n===== АГРЕГАЦІЯ ВИТРАТ =====\n")
console.log(aggregatedTransactions)