import { GlobalContext } from "../context/GlobalState";
import { useContext } from "react";

function IncomeExpense() {
    const { transactions } = useContext(GlobalContext);

    const amount = transactions.map((t) => t.amount);
    const income = amount
        .filter((a) => a > 0)
        .reduce((acc, item) => (acc += item), 0)
        .toFixed(2);
    const expense = Math.abs(
        amount.filter((a) => a < 0).reduce((acc, item) => (acc += item), 0),
    ).toFixed(2);

    return (
        <div className="inc-exp-container">
            <div>
                <h4>Income</h4>
                <p className="money plus">{income}$</p>
            </div>
            <div>
                <h4>Expense</h4>
                <p className="money minus">{expense}$</p>
            </div>
        </div>
    );
}

export default IncomeExpense;
