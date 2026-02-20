import { useState } from "react";
import { GlobalContext } from "../context/GlobalState";
import { useContext } from "react";

const AddTransaction = () => {
    const [text, setText] = useState("");
    const [amount, setAmount] = useState(0);
    const { createTransaction } = useContext(GlobalContext);

    function handleText(e) {
        setText(e.target.value);
    }
    function handleAmount(e) {
        setAmount(e.target.value);
    }
    function onSubmit(e) {
        e.preventDefault();
        const newTransction = {
            id: crypto.randomUUID(),
            text: text,
            amount: parseFloat(amount),
        };
        createTransaction(newTransction);
    }

    return (
        <div>
            <h3>Add New Transaction</h3>
            <form onSubmit={onSubmit} id="form">
                <div className="form-control">
                    <label htmlFor="text">Text</label>
                    <input
                        type="text"
                        value={text}
                        onChange={handleText}
                        placeholder="Enter text..."
                    />
                    <label htmlFor="amount">
                        Amount <br />
                        (negative - expense, positve - income)
                    </label>
                    <input
                        type="number"
                        value={amount}
                        onChange={handleAmount}
                        placeholder="Enter amount..."
                    />
                </div>
                <button className="btn">Add Transaction</button>
            </form>
        </div>
    );
};

export default AddTransaction;
