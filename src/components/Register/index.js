import { Component } from 'react'
import { Navigate, Link } from 'react-router-dom'
import './index.css'

class Register extends Component {
  state = {
    email: '',
    password: '',
    errorMsg: '',
    isRegistered: false,
    successMsg:'',
    isError:false
  }

  handleChange = (field, value) => {
    this.setState({ [field]: value })
  }

  onSubmitForm = async (event) => {
    event.preventDefault()

    const { email, password } = this.state
    const userDetails = { email, password }

    const response = await fetch('http://localhost:3000/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userDetails),
    })

    const data = await response.json()

    if (response.ok) {
      <Navigate to="/login" />
      this.setState({ isRegistered: true ,successMsg:data.message,email:'',password:''})
    } else {
      this.setState({isError:true, errorMsg: data.message })
    }
  }

  render() {
    const { email, password, errorMsg, isRegistered ,successMsg,isError} = this.state

    if (isRegistered) {
      return <Navigate to="/login" />
    }

    return (
      <div className="register-container">
        <h1>Register</h1>

        <form className="register-form" onSubmit={this.onSubmitForm}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            className='email'
            onChange={(e) => this.handleChange('email', e.target.value)}
            required
          />

          <input
            type="password"
            className='password'
            placeholder="Password"
            value={password}
            onChange={(e) => this.handleChange('password', e.target.value)}
            required
          />

          <button type="submit">Register</button>
            {isRegistered&&<p>{successMsg}</p>}
          {isError && <p className="error-msg">{errorMsg}</p>}
        </form>

        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    )
  }
}

export default Register
