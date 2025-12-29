import { Transaction, Account } from './classes';
import { ITransaction, ISummary } from './types';
/**
 * Создаёт транзакцию с текущей датой
 */
export declare function createTransaction(id: number, amount: number, type: 'income' | 'expense', description: string): Transaction;
/**
 * Проверяет, является ли транзакция валидной
 */
export declare function isValidTransaction(transaction: ITransaction): boolean;
/**
 * Рассчитывает баланс из массива транзакций
 */
export declare function calculateBalance(transactions: ITransaction[]): number;
/**
 * Рассчитывает сводку из массива транзакций
 */
export declare function calculateSummary(transactions: ITransaction[]): ISummary;
/**
 * Форматирует денежную сумму
 */
export declare function formatCurrency(amount: number): string;
/**
 * Группирует транзакции по месяцам
 */
export declare function groupTransactionsByMonth(transactions: ITransaction[]): Map<string, ITransaction[]>;
/**
 * Возвращает статистику по транзакциям за период
 */
export declare function getTransactionsStats(transactions: ITransaction[], startDate?: Date, endDate?: Date): {
    count: number;
    totalIncome: number;
    totalExpenses: number;
    averageTransaction: number;
    largestIncome: number;
    largestExpense: number;
};
/**
 * Сравнивает два счета по балансу
 */
export declare function compareAccountsByBalance(account1: Account, account2: Account): number;
/**
 * Фильтрует транзакции по описанию
 */
export declare function filterTransactionsByKeyword(transactions: ITransaction[], keyword: string): ITransaction[];
/**
 * Экспортирует данные счета в CSV формат
 */
export declare function exportAccountToCSV(account: Account): string;
//# sourceMappingURL=functions.d.ts.map