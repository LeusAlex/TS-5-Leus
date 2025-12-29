"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createTransaction = createTransaction;
exports.isValidTransaction = isValidTransaction;
exports.calculateBalance = calculateBalance;
exports.calculateSummary = calculateSummary;
exports.formatCurrency = formatCurrency;
exports.groupTransactionsByMonth = groupTransactionsByMonth;
exports.getTransactionsStats = getTransactionsStats;
exports.compareAccountsByBalance = compareAccountsByBalance;
exports.filterTransactionsByKeyword = filterTransactionsByKeyword;
exports.exportAccountToCSV = exportAccountToCSV;
const classes_1 = require("./classes");
// Вспомогательные функции для работы с финансами
/**
 * Создаёт транзакцию с текущей датой
 */
function createTransaction(id, amount, type, description) {
    const date = new Date().toISOString().split('T')[0]; // Только дата YYYY-MM-DD
    return new classes_1.Transaction(id, amount, type, date, description);
}
/**
 * Проверяет, является ли транзакция валидной
 */
function isValidTransaction(transaction) {
    return (transaction.id > 0 &&
        transaction.amount > 0 &&
        ['income', 'expense'].includes(transaction.type) &&
        !isNaN(Date.parse(transaction.date)) &&
        transaction.description.trim().length > 0);
}
/**
 * Рассчитывает баланс из массива транзакций
 */
function calculateBalance(transactions) {
    return transactions.reduce((balance, transaction) => {
        return transaction.type === 'income'
            ? balance + transaction.amount
            : balance - transaction.amount;
    }, 0);
}
/**
 * Рассчитывает сводку из массива транзакций
 */
function calculateSummary(transactions) {
    const income = transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
    const expenses = transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);
    return {
        income,
        expenses,
        balance: income - expenses
    };
}
/**
 * Форматирует денежную сумму
 */
function formatCurrency(amount) {
    return new Intl.NumberFormat('ru-RU', {
        style: 'currency',
        currency: 'RUB',
        minimumFractionDigits: 2
    }).format(amount);
}
/**
 * Группирует транзакции по месяцам
 */
function groupTransactionsByMonth(transactions) {
    const groups = new Map();
    transactions.forEach(transaction => {
        const date = new Date(transaction.date);
        const monthKey = `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}`;
        if (!groups.has(monthKey)) {
            groups.set(monthKey, []);
        }
        groups.get(monthKey).push(transaction);
    });
    return groups;
}
/**
 * Возвращает статистику по транзакциям за период
 */
function getTransactionsStats(transactions, startDate, endDate) {
    let filteredTransactions = [...transactions];
    if (startDate) {
        filteredTransactions = filteredTransactions.filter(t => new Date(t.date) >= startDate);
    }
    if (endDate) {
        filteredTransactions = filteredTransactions.filter(t => new Date(t.date) <= endDate);
    }
    const incomes = filteredTransactions.filter(t => t.type === 'income');
    const expenses = filteredTransactions.filter(t => t.type === 'expense');
    const totalIncome = incomes.reduce((sum, t) => sum + t.amount, 0);
    const totalExpenses = expenses.reduce((sum, t) => sum + t.amount, 0);
    const largestIncome = incomes.length > 0
        ? Math.max(...incomes.map(t => t.amount))
        : 0;
    const largestExpense = expenses.length > 0
        ? Math.max(...expenses.map(t => t.amount))
        : 0;
    const totalAmount = filteredTransactions.reduce((sum, t) => sum + t.amount, 0);
    const averageTransaction = filteredTransactions.length > 0
        ? totalAmount / filteredTransactions.length
        : 0;
    return {
        count: filteredTransactions.length,
        totalIncome,
        totalExpenses,
        averageTransaction,
        largestIncome,
        largestExpense
    };
}
/**
 * Сравнивает два счета по балансу
 */
function compareAccountsByBalance(account1, account2) {
    return account2.balance - account1.balance;
}
/**
 * Фильтрует транзакции по описанию
 */
function filterTransactionsByKeyword(transactions, keyword) {
    const lowerKeyword = keyword.toLowerCase();
    return transactions.filter(t => t.description.toLowerCase().includes(lowerKeyword));
}
/**
 * Экспортирует данные счета в CSV формат
 */
function exportAccountToCSV(account) {
    const headers = ['ID', 'Дата', 'Тип', 'Сумма', 'Описание'];
    const rows = account.transactions.map(t => [
        t.id.toString(),
        t.date,
        t.type,
        t.amount.toString(),
        t.description
    ]);
    const csvContent = [
        headers.join(','),
        ...rows.map(row => row.join(','))
    ].join('\n');
    return csvContent;
}
//# sourceMappingURL=functions.js.map