import { GlobalContext } from "../context/GlobalState";
import { useContext } from "react";
import Transaction from "./Transaction";
const TransactionList = () => {
    const { transactions } = useContext(GlobalContext);
    return (
        <div>
            <h3>History</h3>
            <ul className="list">
                {transactions.map((t) => (
                    <>
                        <Transaction t={t} key={t.id} />
                    </>
                ))}
            </ul>
        </div>
    );
};

export default TransactionList;
