import './TransactionItem.css';

function TransactionItem({ transaction, onEdit, onDelete }) {
  // Format date to readable format
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  // Format amount with currency symbol
  const formatAmount = (amount) => {
    return `₹${amount.toFixed(2)}`;
  };

  return (
    <div className={`transaction-item ${transaction.type}`}>
      <div className="transaction-info">
        <div className="transaction-main">
          <span className="transaction-category">{transaction.category}</span>
          <span className={`transaction-amount ${transaction.type}`}>
            {transaction.type === 'expense' ? '-' : '+'}
            {formatAmount(transaction.amount)}
          </span>
        </div>
        {transaction.description && (
          <div className="transaction-description">{transaction.description}</div>
        )}
        <div className="transaction-date">{formatDate(transaction.date)}</div>
      </div>
      <div className="transaction-actions">
        <button 
          onClick={() => onEdit(transaction)} 
          className="edit-btn"
        >
          Edit
        </button>
        <button 
          onClick={() => onDelete(transaction.id)} 
          className="delete-btn"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TransactionItem;