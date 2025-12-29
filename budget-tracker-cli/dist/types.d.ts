export interface ITransaction {
    id: number;
    amount: number;
    type: 'income' | 'expense';
    date: string;
    description: string;
}
export interface ISummary {
    income: number;
    expenses: number;
    balance: number;
}
export interface IAccount {
    id: number;
    name: string;
    getSummary(): ISummary;
    getSummaryString(): string;
}
export interface IAccountManager {
    addAccount(account: IAccount): void;
    removeAccountById(accountId: number): boolean;
    getAccountById(id: number): IAccount | undefined;
    getAllAccounts(): IAccount[];
    getSummary(): ISummary;
    getSummaryString(): string;
}
//# sourceMappingURL=types.d.ts.map