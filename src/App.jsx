import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import ExpensesList from './components/ExpensesList';

function App() {
  return (
    <div className="App">
      <h1>Budget Tracker</h1>
      <Routes>
        <Route path="/" element={<ExpensesList />} />
      </Routes>
    </div>
  );
}

export default App;