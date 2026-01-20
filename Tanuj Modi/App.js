import React, {
  useState,
  useEffect,
  useRef,
  useMemo,
  useCallback
} from "react";
import "./App.css";

const App = () => {
  // useState
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [expenses, setExpenses] = useState([]);

  // useRef (focus control)
  const titleInputRef = useRef(null);

  // useEffect (mock API fetch)
  useEffect(() => {
    const fetchExpenses = async () => {
      // Mock API data
      const mockData = [
        { id: 1, title: "Groceries", amount: 1200 },
        { id: 2, title: "Internet Bill", amount: 800 }
      ];
      setExpenses(mockData);
    };

    fetchExpenses();
    titleInputRef.current.focus();
  }, []);

  // useCallback (optimized handlers)
  const addExpense = useCallback(
    (e) => {
      e.preventDefault();
      if (!title || !amount) return;

      setExpenses((prev) => [
        ...prev,
        {
          id: Date.now(),
          title,
          amount: Number(amount)
        }
      ]);

      setTitle("");
      setAmount("");
      titleInputRef.current.focus();
    },
    [title, amount]
  );

  // useMemo (optimized calculation)
  const totalExpense = useMemo(() => {
    return expenses.reduce((sum, exp) => sum + exp.amount, 0);
  }, [expenses]);

  return (
    <div className="container">
      <h1>Expense Tracker</h1>

      <form onSubmit={addExpense} className="expense-form">
        <input
          ref={titleInputRef}
          type="text"
          placeholder="Expense title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button>Add</button>
      </form>

      <div className="expense-list">
        {expenses.map((exp) => (
          <div key={exp.id} className="expense-item">
            <span>{exp.title}</span>
            <span>₹{exp.amount}</span>
          </div>
        ))}
      </div>

      <h2>Total: ₹{totalExpense}</h2>
    </div>
  );
};

export default App;