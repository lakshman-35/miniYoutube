import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'
import {
  LoginContainer,
  LoginCard,
  Input,
  Button,
  ErrorMsg,
  Label,
  LogoImg,
} from './styledComponents'

class Login extends Component {
  state = {
    username: '',
    password: '',
    showPassword: false,
    errorMsg: '',
    showError: false,
  }

  onChangeUsername = e => this.setState({username: e.target.value})

  onChangePassword = e => this.setState({password: e.target.value})

  onToggleShowPassword = () =>
    this.setState(prev => ({showPassword: !prev.showPassword}))

  onSubmitForm = async e => {
    e.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch('https://apis.ccbp.in/login', options)
    const data = await response.json()
    if (response.ok) {
      Cookies.set('jwt_token', data.jwt_token, {expires: 30})
      const {history} = this.props
      history.replace('/')
    } else {
      this.setState({errorMsg: data.error_msg, showError: true})
    }
  }

  render() {
    const {username, password, showPassword, errorMsg, showError} = this.state
    const token = Cookies.get('jwt_token')
    if (token) {
      return <Redirect to="/" />
    }
    return (
      <LoginContainer>
        <LoginCard onSubmit={this.onSubmitForm}>
          <LogoImg
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
            alt="website logo"
          />
          <Label htmlFor="username">USERNAME</Label>
          <Input
            type="text"
            id="username"
            value={username}
            onChange={this.onChangeUsername}
          />
          <Label htmlFor="password">PASSWORD</Label>
          <Input
            type={showPassword ? 'text' : 'password'}
            id="password"
            value={password}
            onChange={this.onChangePassword}
          />
          <div>
            <input
              type="checkbox"
              id="showPassword"
              onChange={this.onToggleShowPassword}
            />
            <label htmlFor="showPassword">Show Password</label>
          </div>
          <Button type="submit">Login</Button>
          {showError && <ErrorMsg>*{errorMsg}</ErrorMsg>}
        </LoginCard>
      </LoginContainer>
    )
  }
}

export default Login
