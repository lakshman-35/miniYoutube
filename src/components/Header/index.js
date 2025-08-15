import {Component} from 'react'
import {FaMoon, FaSun} from 'react-icons/fa'
import {withRouter, Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import Popup from 'reactjs-popup'
import ThemeContext from '../../context/ThemeContext'
import {
  HeaderBar,
  Left,
  LogoImg,
  Right,
  ThemeBtn,
  ProfileImg,
  LogoutBtn,
  PopupCard,
  PopupActions,
  PopupButtonOutline,
  PopupButtonSolid,
} from './styledComponents'

class Header extends Component {
  onConfirmLogout = () => {
    Cookies.remove('jwt_token')
    const {history} = this.props
    history.replace('/login')
  }

  render() {
    return (
      <ThemeContext.Consumer>
        {({isDarkTheme, toggleTheme}) => {
          const logoSrc = isDarkTheme
            ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
            : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'

          return (
            <HeaderBar isDark={isDarkTheme}>
              <Left>
                <Link to="/">
                  <LogoImg src={logoSrc} alt="website logo" />
                </Link>
              </Left>
              <Right>
                <ThemeBtn
                  type="button"
                  data-testid="theme"
                  aria-label="toggle theme"
                  onClick={toggleTheme}
                >
                  {isDarkTheme ? <FaMoon /> : <FaSun />}
                </ThemeBtn>
                <ProfileImg
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
                  alt="profile"
                />
                <Popup
                  modal
                  trigger={<LogoutBtn type="button">Logout</LogoutBtn>}
                  className="logout-popup"
                >
                  {close => (
                    <PopupCard isDark={isDarkTheme}>
                      <p>Are you sure, you want to logout?</p>
                      <PopupActions>
                        <PopupButtonOutline
                          type="button"
                          onClick={() => close()}
                        >
                          Cancel
                        </PopupButtonOutline>
                        <PopupButtonSolid
                          type="button"
                          onClick={this.onConfirmLogout}
                        >
                          Confirm
                        </PopupButtonSolid>
                      </PopupActions>
                    </PopupCard>
                  )}
                </Popup>
              </Right>
            </HeaderBar>
          )
        }}
      </ThemeContext.Consumer>
    )
  }
}

export default withRouter(Header)
