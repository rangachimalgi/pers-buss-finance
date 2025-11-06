import { useState } from 'react';
import useLocalStorage from './Hooks/useLocalStorage.js';
import TransactionForm from './Components/Transactions/TransactionForm';
import TransactionList from './Components/Transactions/TransactionList.js';
import './App.css';

function App() {
  // Use our custom hook to manage transactions in localStorage
  const [transactions, setTransactions] = useLocalStorage('transactions', []);

  // Add new transaction
  const handleAddTransaction = (transaction) => {
    setTransactions([...transactions, transaction]);
  };

  // Edit transaction
  const handleEditTransaction = (updatedTransaction) => {
    setTransactions(
      transactions.map((t) =>
        t.id === updatedTransaction.id ? updatedTransaction : t
      )
    );
  };

  // Delete transaction
  const handleDeleteTransaction = (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      setTransactions(transactions.filter((t) => t.id !== id));
    }
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>💰 Personal Finance Tracker</h1>
      </header>
      
      <main className="app-main">
        <TransactionForm onAddTransaction={handleAddTransaction} />
        <TransactionList
          transactions={transactions}
          onEdit={handleEditTransaction}
          onDelete={handleDeleteTransaction}
        />
      </main>
    </div>
  );
}

export default App;