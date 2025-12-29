"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AccountManager = exports.Account = exports.Transaction = void 0;
class Transaction {
    constructor(id, amount, type, date, description) {
        this.id = id;
        this.amount = amount;
        this.type = type;
        this.date = date;
        this.description = description;
    }
    toString() {
        const sign = this.type === 'income' ? '+' : '-';
        const formattedAmount = `${sign}${this.amount.toFixed(2)}`;
        const date = new Date(this.date).toLocaleDateString('ru-RU');
        return `[${date}] ${this.description}: ${formattedAmount} (ID: ${this.id})`;
    }
}
exports.Transaction = Transaction;
class Account {
    constructor(id, name) {
        this.id = id;
        this.name = name;
        this.transactions = [];
    }
    // Геттер для общей суммы доходов
    get income() {
        return this.transactions
            .filter(t => t.type === 'income')
            .reduce((sum, t) => sum + t.amount, 0);
    }
    // Геттер для общей суммы расходов
    get expenses() {
        return this.transactions
            .filter(t => t.type === 'expense')
            .reduce((sum, t) => sum + t.amount, 0);
    }
    // Геттер для текущего баланса
    get balance() {
        return this.income - this.expenses;
    }
    // Метод для добавления транзакции
    addTransaction(transaction) {
        this.transactions.push(transaction);
    }
    // Метод для получения сводки
    getSummary() {
        return {
            income: this.income,
            expenses: this.expenses,
            balance: this.balance
        };
    }
    // Метод для получения строки сводки
    getSummaryString() {
        const summary = this.getSummary();
        return `${this.name}: Баланс: ${summary.balance.toFixed(2)}, ` +
            `Доходы: ${summary.income.toFixed(2)}, ` +
            `Расходы: ${summary.expenses.toFixed(2)}, ` +
            `Транзакций: ${this.transactions.length}`;
    }
    // Метод для строкового представления счёта
    toString() {
        const summary = this.getSummary();
        const transactionCount = this.transactions.length;
        let result = `=== Счёт: ${this.name} ===\n`;
        result += `ID: ${this.id}\n`;
        result += `Баланс: ${summary.balance.toFixed(2)}\n`;
        result += `Доходы: ${summary.income.toFixed(2)}\n`;
        result += `Расходы: ${summary.expenses.toFixed(2)}\n`;
        result += `Количество транзакций: ${transactionCount}\n`;
        if (transactionCount > 0) {
            result += `\nПоследние транзакции:\n`;
            const recentTransactions = this.transactions.slice(-5);
            recentTransactions.forEach(transaction => {
                result += `  ${transaction.toString()}\n`;
            });
        }
        return result;
    }
}
exports.Account = Account;
class AccountManager {
    constructor() {
        this.accounts = [];
    }
    // Геттер для общей суммы доходов по всем счетам
    get income() {
        return this.accounts.reduce((sum, account) => sum + account.income, 0);
    }
    // Геттер для общей суммы расходов по всем счетам
    get expenses() {
        return this.accounts.reduce((sum, account) => sum + account.expenses, 0);
    }
    // Геттер для общего баланса по всем счетам
    get balance() {
        return this.accounts.reduce((sum, account) => sum + account.balance, 0);
    }
    // Метод для добавления счёта
    addAccount(account) {
        this.accounts.push(account);
    }
    // Метод для удаления счёта по ID
    removeAccountById(accountId) {
        const initialLength = this.accounts.length;
        this.accounts = this.accounts.filter(account => account.id !== accountId);
        return this.accounts.length < initialLength;
    }
    // Метод для получения счёта по ID
    getAccountById(id) {
        return this.accounts.find(account => account.id === id);
    }
    // Метод для получения всех счетов
    getAllAccounts() {
        return [...this.accounts];
    }
    // Метод для получения сводки по всем счетам
    getSummary() {
        return {
            income: this.income,
            expenses: this.expenses,
            balance: this.balance
        };
    }
    // Метод для получения строки сводки
    getSummaryString() {
        const summary = this.getSummary();
        return `Общая сводка: Счетов: ${this.accounts.length}, ` +
            `Баланс: ${summary.balance.toFixed(2)}, ` +
            `Доходы: ${summary.income.toFixed(2)}, ` +
            `Расходы: ${summary.expenses.toFixed(2)}`;
    }
    // Метод для строкового представления менеджера счетов
    toString() {
        const summary = this.getSummary();
        const accountCount = this.accounts.length;
        let result = '=== Учёт бюджета ===\n\n';
        result += `Общая статистика:\n`;
        result += `  Всего счетов: ${accountCount}\n`;
        result += `  Общий баланс: ${summary.balance.toFixed(2)}\n`;
        result += `  Общие доходы: ${summary.income.toFixed(2)}\n`;
        result += `  Общие расходы: ${summary.expenses.toFixed(2)}\n\n`;
        if (accountCount > 0) {
            result += `Детали по счетам:\n`;
            this.accounts.forEach(account => {
                result += `  - ${account.getSummaryString()}\n`;
            });
        }
        else {
            result += `Счета не добавлены.\n`;
        }
        return result;
    }
}
exports.AccountManager = AccountManager;
//# sourceMappingURL=classes.js.map