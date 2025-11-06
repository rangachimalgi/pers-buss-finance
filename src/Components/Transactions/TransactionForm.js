import { useState } from "react";
import './TransactionForm.css';

function TransactionForm({onAddTransaction}) {
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!amount || amount <= 0) {
      alert("Amount is required and must be greater than 0");
      return;
    }

    const transaction = {
        id: Date.now().toString(),
        type: type,
        amount: parseFloat(amount),
        category: category,
        date: date,
        description: description,
        mode: "personal",
    }

    onAddTransaction(transaction);

    //reset form 
    setAmount("");
    setCategory("Food");
    setDate(new Date().toISOString().split("T")[0]);
    setDescription("");
  };

  // predefined categories
  const categories = [
    { id: 1, name: "Food", color: "#FF5733" },
    { id: 2, name: "Transport", color: "#33FF57" },
    { id: 3, name: "Entertainment", color: "#3357FF" },
    { id: 4, name: "Bills", color: "#FF33A1" },
    { id: 5, name: "Other", color: "#33FFA1" },
  ];

  return (
    <div className="transaction-form-container">
      <h2>Add Transaction</h2>
      <form onSubmit={handleSubmit} className="transaction-form">
        <div className="form-group">
          <label>Type:</label>
          <div className="type-button">
            <button
              type="button"
              className={`${type === "expense" ? "active" : ""}`}
              onClick={() => setType("expense")}
            >
              Expense
            </button>
            <button
              type="button"
              className={`${type === "income" ? "active" : ""}`}
              onClick={() => setType("income")}
            >
              Income
            </button>
          </div>
        </div>

        {/* Amount */}
        <div className="form-group">
          <label>Amount:</label>
          <input
            type="number"
            id="amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter the Amount"
            required
          ></input>
        </div>

        {/* Category */}
        <div className="form-group">
          <label>Category:</label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          >
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* Date */}
        <div className="form-group">
          <label>Date:</label>
          <input
            type="date"
            id="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          ></input>
        </div>

        {/* Description */}
        <div className="form-group">
          <label>Description:</label>
          <input
            type="text"
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></input>
        </div>

        {/* Submit button */}
        <div className="form-group" >
            <button type="submit" onClick={handleSubmit}>Add Transaction</button>
        </div>
      </form>
    </div>
  );
}
export default TransactionForm;
