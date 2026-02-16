import { Component } from 'react';
import Cookies from 'js-cookie';
import { Navigate, Link } from 'react-router-dom';
import Header from '../Header';
import './index.css';

class Home extends Component {
  state = {
    title: '',
    amount: '',
    category: 'Food',
    date: '',
    note: '',
    expenseDetails: [],
    errorMsg: '',
    loading: false,
    showAll: false,
  };

  componentDidMount() {
    this.getExpenses();
  }

  getExpenses = async () => {
    this.setState({ loading: true });
    const jwtToken = Cookies.get('jwt_token');

    try {
      const response = await fetch('http://localhost:3000/expenses', {
        headers: {
          Authorization: `Bearer ${jwtToken}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        this.setState({ expenseDetails: data, errorMsg: '' });
      } else {
        this.setState({ errorMsg: 'Failed to fetch expenses' });
      }
    } catch (error) {
      this.setState({ errorMsg: 'Something went wrong' });
    }

    this.setState({ loading: false });
  };

  handleChange = (field, value) => {
    this.setState({ [field]: value });
  };

  onSubmitForm = async (event) => {
    event.preventDefault();

    const { title, amount, category, date, note } = this.state;
    const jwtToken = Cookies.get('jwt_token');

    const newExpense = { title, amount, category, date, note };

    try {
      const response = await fetch('http://localhost:3000/expenses', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${jwtToken}`,
        },
        body: JSON.stringify(newExpense),
      });

      if (response.ok) {
        this.setState({
          title: '',
          amount: '',
          category: 'Food',
          date: '',
          note: '',
          errorMsg: '',
        });

        this.getExpenses();
      } else {
        const errorData = await response.json();
        this.setState({
          errorMsg: errorData.error_msg || 'Failed to add expense',
        });
      }
    } catch (error) {
      this.setState({ errorMsg: 'Something went wrong' });
    }
  };

  toggleView = () => {
    this.setState((prevState) => ({
      showAll: !prevState.showAll,
    }));
  };

  render() {
    const {
      title,
      amount,
      category,
      date,
      note,
      expenseDetails,
      errorMsg,
      loading,
      showAll,
    } = this.state;

    const jwtToken = Cookies.get('jwt_token');
    if (!jwtToken) return <Navigate to="/login" />;

    const expensesToShow = showAll
      ? expenseDetails
      : expenseDetails.slice(0, 3);

    return (
      <>
        <Header />
        <div className="home-container">
          <h1>Bellcorp Expenses Tracker</h1>

          {/* Expense Form */}
          <form className="home-form" onSubmit={this.onSubmitForm}>
            <input
              value={title}
              onChange={(e) => this.handleChange('title', e.target.value)}
              placeholder="Title"
              required
            />

            <input
              value={amount}
              onChange={(e) => this.handleChange('amount', e.target.value)}
              placeholder="Amount"
              type="number"
              required
            />

            <select
              value={category}
              onChange={(e) => this.handleChange('category', e.target.value)}
            >
              <option value="Food">Food</option>
              <option value="Transport">Transport</option>
              <option value="Shopping">Shopping</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Others">Other</option>
            </select>

            <input
              type="date"
              value={date}
              onChange={(e) => this.handleChange('date', e.target.value)}
              required
            />

            <textarea
              value={note}
              onChange={(e) => this.handleChange('note', e.target.value)}
              placeholder="Notes"
            />

            <button type="submit" className="submit">
              Add Expense
            </button>

            {errorMsg && <p className="error-msg">{errorMsg}</p>}
          </form>

          <Link to="/dashboard">
            <button className="view-summary">View Dashboard</button>
          </Link>

          
          <div className="expense-list">
            <h2>Expense List</h2>

            {loading ? (
              <p>Loading expenses...</p>
            ) : expenseDetails.length === 0 ? (
              <p>No expenses added yet.</p>
            ) : (
              <>
                {expensesToShow.map((expense) => (
                  
                  <div key={expense.id} className="expense-item">
                    <h3>{expense.title}</h3>
                    <p>₹ {expense.amount}</p>
                    <p>{expense.category}</p>
                    <p>{expense.date}</p>
                    <p>{expense.note}</p>
                  </div>
                ))}

                {expenseDetails.length > 1 && (
                  <button
                    className="view-summary"
                    onClick={this.toggleView}
                  >
                    {showAll ? 'Show Less' : 'View More'}
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </>
    );
  }
}

export default Home;
