import { useContext } from "react";
import { GlobalContext } from "../context/GlobalState";
const Transaction = ({ t }) => {
    const { deleteTransaction } = useContext(GlobalContext);
    return (
        <div>
            <li className={t.amount > 0 ? "plus" : "minus"}>
                {t.text} <span>{t.amount}$</span>
                <button
                    onClick={() => {
                        deleteTransaction(t.id);
                    }}
                    className="delete-btn"
                >
                    X
                </button>
            </li>
        </div>
    );
};

export default Transaction;
