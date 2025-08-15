import {Component} from 'react'
import ThemeContext from '../../context/ThemeContext'
import PageShell from '../PageShell'
import {Wrap} from './styledComponents'

class NotFound extends Component {
  render() {
    return (
      <ThemeContext.Consumer>
        {({isDarkTheme}) => {
          const img = isDarkTheme
            ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-dark-theme-img.png'
            : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-light-theme-img.png'
          const color = isDarkTheme ? '#f9f9f9' : '#212121'
          const sub = isDarkTheme ? '#94a3b8' : '#64748b'
          return (
            <PageShell>
              <Wrap>
                <img
                  src={img}
                  alt="not found"
                  style={{maxWidth: 420, width: '100%'}}
                />
                <h2 style={{color}}>Page Not Found</h2>
                <p style={{color: sub}}>
                  We are sorry, the page you requested could not be found.
                </p>
              </Wrap>
            </PageShell>
          )
        }}
      </ThemeContext.Consumer>
    )
  }
}

export default NotFound
