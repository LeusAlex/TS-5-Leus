import { ITransaction, ISummary, IAccount, IAccountManager } from './types';
export declare class Transaction implements ITransaction {
    id: number;
    amount: number;
    type: 'income' | 'expense';
    date: string;
    description: string;
    constructor(id: number, amount: number, type: 'income' | 'expense', date: string, description: string);
    toString(): string;
}
export declare class Account implements IAccount, ISummary {
    id: number;
    name: string;
    transactions: Transaction[];
    constructor(id: number, name: string);
    get income(): number;
    get expenses(): number;
    get balance(): number;
    addTransaction(transaction: Transaction): void;
    getSummary(): ISummary;
    getSummaryString(): string;
    toString(): string;
}
export declare class AccountManager implements IAccountManager, ISummary {
    accounts: Account[];
    get income(): number;
    get expenses(): number;
    get balance(): number;
    addAccount(account: Account): void;
    removeAccountById(accountId: number): boolean;
    getAccountById(id: number): Account | undefined;
    getAllAccounts(): Account[];
    getSummary(): ISummary;
    getSummaryString(): string;
    toString(): string;
}
//# sourceMappingURL=classes.d.ts.map