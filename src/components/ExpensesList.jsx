import { useState, useEffect } from 'react';

const API_BASE_URL = 'https://budget-tracker-api-yaz5.onrender.com'; 

function ExpensesList() {
  const [expenses, setExpenses] = useState([]);
  const [formData, setFormData] = useState({ title: '', amount: '', date: '', category: '' });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/expenses`);
      if (!response.ok) throw new Error('Failed to fetch expenses');
      const data = await response.json();
      setExpenses(data);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const method = editingId ? 'PATCH' : 'POST';
    const url = editingId ? `${API_BASE_URL}/expenses/${editingId}` : `${API_BASE_URL}/expenses`;

    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ expense: formData }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(JSON.stringify(errorData));
      }

      fetchExpenses();
      resetForm();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (expense) => {
    setFormData({
      title: expense.title || '',
      amount: expense.amount || '',
      date: expense.date ? expense.date.split('T')[0] : '',
      category: expense.category || ''
    });
    setEditingId(expense.id);
  };

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/expenses/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete');
      fetchExpenses();
    } catch (err) {
      setError(err.message);
    }
  };

  const resetForm = () => {
    setFormData({ title: '', amount: '', date: '', category: '' });
    setEditingId(null);
  };

  return (
    <div>
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}

      <h2>Expenses List</h2>
      {expenses.length === 0 ? (
        <p>No expenses yet.</p>
      ) : (
        <ul>
          {expenses.map((expense) => (
            <li key={expense.id}>
              <strong>{expense.title}</strong> - €{expense.amount} on {expense.date} ({expense.category})
              <button onClick={() => handleEdit(expense)} style={{ marginLeft: '10px' }}>Edit</button>
              <button onClick={() => handleDelete(expense.id)} style={{ marginLeft: '5px', color: 'red' }}>Delete</button>
            </li>
          ))}
        </ul>
      )}

      <h2>{editingId ? 'Edit' : 'Add New'} Expense</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="title"
          value={formData.title}
          onChange={handleInputChange}
          placeholder="Title"
          required
        />
        <input
          name="amount"
          type="number"
          step="0.01"
          value={formData.amount}
          onChange={handleInputChange}
          placeholder="Amount"
          required
        />
        <input
          name="date"
          type="date"
          value={formData.date}
          onChange={handleInputChange}
          required
        />
        <input
          name="category"
          value={formData.category}
          onChange={handleInputChange}
          placeholder="Category"
          required
        />
        <button type="submit">Save</button>
        {editingId && <button type="button" onClick={resetForm} style={{ marginLeft: '10px' }}>Cancel</button>}
      </form>
    </div>
  );
}

export default ExpensesList;