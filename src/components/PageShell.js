import {Component} from 'react'
import styled from 'styled-components'
import Header from './Header'
import Sidebar from './Sidebar'
import ThemeContext from '../context/ThemeContext'

const Wrap = styled.div`
  background-color: ${p => (p.isDark ? '#0f0f0f' : '#f9f9f9')};
  min-height: 100vh;
`

const Body = styled.div`
  display: flex;
`

const Content = styled.main`
  flex: 1;
  min-height: calc(100vh - 64px);
`

class PageShell extends Component {
  render() {
    const {children} = this.props
    return (
      <ThemeContext.Consumer>
        {({isDarkTheme}) => (
          <Wrap isDark={isDarkTheme}>
            <Header />
            <Body>
              <Sidebar />
              <Content>{children}</Content>
            </Body>
          </Wrap>
        )}
      </ThemeContext.Consumer>
    )
  }
}

export default PageShell
