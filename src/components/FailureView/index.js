import {Component} from 'react'
import ThemeContext from '../../context/ThemeContext'

class FailureView extends Component {
  render() {
    const {onRetry} = this.props
    return (
      <ThemeContext.Consumer>
        {({isDarkTheme}) => {
          const img = isDarkTheme
            ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
            : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
          const color = isDarkTheme ? '#f9f9f9' : '#212121'
          const sub = isDarkTheme ? '#e2e8f0' : '#64748b'
          return (
            <div style={{textAlign: 'center', padding: 24}}>
              <img
                src={img}
                alt="failure view"
                style={{maxWidth: 420, width: '100%'}}
              />
              <h2 style={{color}}>Oops! Something Went Wrong</h2>
              <p style={{color: sub}}>
                We are having some trouble to complete your request. Please try
                again.
              </p>
              <button type="button" onClick={onRetry}>
                Retry
              </button>
            </div>
          )
        }}
      </ThemeContext.Consumer>
    )
  }
}

export default FailureView
