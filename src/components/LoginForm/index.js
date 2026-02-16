import { Component } from 'react'
import Cookies from 'js-cookie'
import { Navigate } from 'react-router-dom'
import './index.css'

class LoginForm extends Component {
  state = {
    email: '',
    password: '',
    showSubmitError: false,
    errorMsg: '',
    navigateToHome: false,
  }

  onChangeemail = event => {
    this.setState({ email: event.target.value })
  }

  onChangePassword = event => {
    this.setState({ password: event.target.value })
  }

  onSubmitForm = async event => {
    event.preventDefault()

    const { email, password } = this.state
    const userDetails = { email, password }

    const response = await fetch('http://localhost:3000/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userDetails),
    })

    const data = await response.json()

    if (response.ok) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.onSubmitFailure(data.message)
    }
  }

  onSubmitSuccess = jwtToken => {
    Cookies.set('jwt_token', jwtToken, {
      expires: 30,
      path: '/',
    })

    this.setState({
      email: '',
      password: '',
      navigateToHome: true,
      showSubmitError: false,
    })
  }

  onSubmitFailure = errorMsg => {
    this.setState({
      showSubmitError: true,
      errorMsg,
    })
  }

  render() {
    const {
      email,
      password,
      showSubmitError,
      errorMsg,
      navigateToHome,
    } = this.state

    const jwtToken = Cookies.get('jwt_token')

    if (jwtToken || navigateToHome) {
      return <Navigate to="/" replace />
    }

    return (
      <div className="login-form-container">
        <h1>Welcome To Bellcorp</h1>

        <form className="form-container" onSubmit={this.onSubmitForm}>
          <div className="input-container">
            <label className="input-label" htmlFor="email">
              email
            </label>
            <input
              type="text"
              id="email"
              value={email}
              placeholder="your name"
              onChange={this.onChangeemail}
              required
            />
          </div>

          <div className="input-container">
            <label className="input-label" htmlFor="password">
              PASSWORD
            </label>
            <input
              type="password"
              id="password"
              value={password}
              placeholder="registered password"
              onChange={this.onChangePassword}
              required
            />
          </div>

          <button type="submit" className="login-button">
            Login
          </button>

          {showSubmitError && (
            <p className="error-message">* {errorMsg}</p>
          )}
        </form>
      </div>
    )
  }
}

export default LoginForm
