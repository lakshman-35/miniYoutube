// src/components/Sidebar/index.js
import {Component} from 'react'
import {Link, withRouter} from 'react-router-dom'
import ThemeContext from '../../context/ThemeContext'
import {
  Aside,
  NavList,
  NavItem,
  SocialBox,
  SocialTitle,
  SocialIcons,
  SocialImg,
} from './styledComponents'

class Sidebar extends Component {
  render() {
    return (
      <ThemeContext.Consumer>
        {({isDarkTheme}) => (
          <Aside isDark={isDarkTheme}>
            <NavList>
              <li>
                <Link to="/" style={{textDecoration: 'none'}}>
                  <NavItem isDark={isDarkTheme}>Home</NavItem>
                </Link>
              </li>
              <li>
                <Link to="/trending" style={{textDecoration: 'none'}}>
                  <NavItem isDark={isDarkTheme}>Trending</NavItem>
                </Link>
              </li>
              <li>
                <Link to="/gaming" style={{textDecoration: 'none'}}>
                  <NavItem isDark={isDarkTheme}>Gaming</NavItem>
                </Link>
              </li>
              <li>
                <Link to="/saved-videos" style={{textDecoration: 'none'}}>
                  <NavItem isDark={isDarkTheme}>Saved Videos</NavItem>
                </Link>
              </li>
            </NavList>

            <SocialBox>
              <SocialTitle isDark={isDarkTheme}>CONTACT US</SocialTitle>
              <SocialIcons>
                <SocialImg
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
                  alt="facebook logo"
                />
                <SocialImg
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
                  alt="twitter logo"
                />
                <SocialImg
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
                  alt="linked in logo"
                />
              </SocialIcons>
              <p
                style={{
                  fontSize: 12,
                  color: isDarkTheme ? '#e2e8f0' : '#475569',
                }}
              >
                Enjoy! Now to see your channels and recommendations!
              </p>
            </SocialBox>
          </Aside>
        )}
      </ThemeContext.Consumer>
    )
  }
}

export default withRouter(Sidebar)
