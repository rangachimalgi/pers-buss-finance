import { useState } from 'react';
import TransactionItem from './TransactionItem';
import './TransactionList.css';

function TransactionList({ transactions, onEdit, onDelete }) {
  const [filterType, setFilterType] = useState('all'); // all, expense, income
  const [searchTerm, setSearchTerm] = useState('');

  // Filter transactions
  const filteredTransactions = transactions.filter((transaction) => {
    // Filter by type
    const matchesType = filterType === 'all' || transaction.type === filterType;
    
    // Filter by search term (category or description)
    const matchesSearch = 
      transaction.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (transaction.description && 
       transaction.description.toLowerCase().includes(searchTerm.toLowerCase()));

    return matchesType && matchesSearch;
  });

  // Sort by date (newest first)
  const sortedTransactions = [...filteredTransactions].sort((a, b) => {
    return new Date(b.date) - new Date(a.date);
  });

  return (
    <div className="transaction-list-container">
      <h2>Transactions</h2>
      
      {/* Filters */}
      <div className="filters">
        <div className="filter-buttons">
          <button
            className={filterType === 'all' ? 'active' : ''}
            onClick={() => setFilterType('all')}
          >
            All
          </button>
          <button
            className={filterType === 'expense' ? 'active' : ''}
            onClick={() => setFilterType('expense')}
          >
            Expenses
          </button>
          <button
            className={filterType === 'income' ? 'active' : ''}
            onClick={() => setFilterType('income')}
          >
            Income
          </button>
        </div>

        <input
          type="text"
          placeholder="Search transactions..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      {/* Transaction Count */}
      <div className="transaction-count">
        {sortedTransactions.length} transaction{sortedTransactions.length !== 1 ? 's' : ''}
      </div>

      {/* Transaction Items */}
      <div className="transaction-items">
        {sortedTransactions.length === 0 ? (
          <div className="empty-state">
            No transactions found. Add your first transaction above!
          </div>
        ) : (
          sortedTransactions.map((transaction) => (
            <TransactionItem
              key={transaction.id}
              transaction={transaction}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default TransactionList;