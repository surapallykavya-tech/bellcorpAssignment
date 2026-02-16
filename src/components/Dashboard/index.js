import { Component } from "react"
import Cookies from "js-cookie"
import Header from "../Header"
import './index.css'

class Dashboard extends Component {
  state = {
    editing: true,
    updatedTitle: "",
    updatedAmount: "",
    updatedCategory: "Food",
    updatedDate: "",
    updatedDescription: "",
    errorMsg: "",
    successMsg: "",
  }

  handleEdit = () => {
    const { expenses } = this.props

    this.setState({
      editing: true,
      updatedTitle: expenses.title,
      updatedAmount: expenses.amount,
      updatedCategory: expenses.category,
      updatedDate: expenses.date,
      updatedDescription: expenses.description,
    })
  }

  handleChange = (field, value) => {
    this.setState({ [field]: value })
  }

  handleSubmit = async (event) => {
    event.preventDefault()

    const {
      updatedTitle,
      updatedAmount,
      updatedCategory,
      updatedDate,
      updatedDescription,
    } = this.state

    const { expenses } = this.props
    const jwtToken = Cookies.get("jwt_token")

    const updatedexpenses = {
      title: updatedTitle,
      amount: updatedAmount,
      category: updatedCategory,
      date: updatedDate,
      description: updatedDescription,
    }

    const response = await fetch(
      `http://localhost:3000/expensess/${expenses.id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${jwtToken}`,
        },
        body: JSON.stringify(updatedexpenses),
      }
    )

    if (response.ok) {
      this.setState({
        editing: false,
        successMsg: "expenses Updated Successfully",
        errorMsg: "",
      })
    } else {
      const data = await response.json()
      this.setState({
        errorMsg: data.error_msg || "Update failed",
        successMsg: "",
      })
    }
  }

  render() {
  
    const {
      editing,
      updatedTitle,
      updatedAmount,
      updatedCategory,
      updatedDate,
      updatedDescription,
      errorMsg,
      successMsg,
    } = this.state
    const { expense } = this.props  

    return (
      <>
        <Header />

      <h1 className="dashboard-heading">Dashboard</h1>
        <p className="dashboard-description">
          This is the Dashboard page where you can view the Dashboard of your expensess.
          You can see the total amount spent, category-wise breakdown,
          and monthly trends.
        </p>

        <div className="update-expenses-container">
          {editing ? (
            <form onSubmit={this.handleSubmit} className="form">
              <input
                type="text"
                value={updatedTitle}
                placeholder="title"
                onChange={(e) =>
                  this.handleChange("updatedTitle", e.target.value)
                }
                required
              />

              <input
                type="number"
                placeholder="amount"
                value={updatedAmount}
                onChange={(e) =>
                  this.handleChange("updatedAmount", e.target.value)
                }
                required
              />

              <select
                value={updatedCategory}
                onChange={(e) =>
                  this.handleChange("updatedCategory", e.target.value)
                }
              >
                <option value="Food">Food</option>
                <option value="Transport">Transport</option>
                <option value="Shopping">Shopping</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Other">Other</option>
              </select>

              <input
                type="date"
                value={updatedDate}
                onChange={(e) =>
                  this.handleChange("updatedDate", e.target.value)
                }
                required
              />

              <textarea
              placeholder="note"
                value={updatedDescription}
                onChange={(e) =>
                  this.handleChange("updatedDescription", e.target.value)
                }
              />

              <button type="submit">Update</button>

              {errorMsg && <p className="error-msg">{errorMsg}</p>}
              {successMsg && <p className="success-msg">{successMsg}</p>}
            </form>
          ) : (
            <>
             <h3>{expense.title}</h3>
                    <p>₹ {expense.amount}</p>
                    <p>{expense.category}</p>
                    <p>{expense.date}</p>
                    <p>{expense.note}</p>
            <button onClick={this.handleEdit}>Edit expenses</button>
        </>
          )}
        </div>
      </>
    )
  }
}

export default Dashboard
