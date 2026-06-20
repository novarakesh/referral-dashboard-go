import {useState} from 'react'
import {Navigate} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'
const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const [showError, setShowError] = useState(false)

  const onSubmitForm = async event => {
    event.preventDefault()

    const userDetails = {
      email,
      password,
    }

    const url =
      'https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/auth/signin'

    const options = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userDetails),
    }

    const response = await fetch(url, options)
    const data = await response.json()

    if (response.ok) {
      Cookies.set('jwt_token', data.data.token, {
        expires: 30,
      })
      window.location.replace('/')
    } else {
      setShowError(true)
      setErrorMsg(data.message)
    }
  }

  const token = Cookies.get('jwt_token')

  if (token !== undefined) {
    return <Navigate to="/" />
  }

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={onSubmitForm}>
        <h1>Go Business</h1>

        <p>Sign in to open your referral dashboard.</p>

        <div>
          <label htmlFor="email">Email</label>
          <br />
          <input
            id="email"
            type="text"
            placeholder="you@example.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="password">Password</label>
          <br />
          <input
            id="password"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
        </div>

        <button type="submit">Sign in</button>

        {showError && <p>*{errorMsg}</p>}
      </form>
    </div>
  )
}

export default Login