import {Component} from 'react'
import {Link} from 'react-router-dom'
import ThemeContext from '../../context/ThemeContext'
import PageShell from '../PageShell'
import {
  Wrap,
  Banner,
  Heading,
  EmptyWrap,
  List,
  Item,
  Thumb,
  Info,
  Title,
  Sub,
} from './styledComponents'

class SavedVideos extends Component {
  renderList = (isDark, vids) => (
    <List>
      {vids.map(v => (
        <li key={v.id}>
          <Link to={`/videos/${v.id}`} style={{textDecoration: 'none'}}>
            <Item isDark={isDark}>
              <Thumb src={v.thumbnailUrl} alt="video thumbnail" />
              <Info>
                <img
                  src={v.channel.profileImageUrl}
                  alt="channel logo"
                  style={{height: 10, width: 10, borderRadius: '50%'}}
                />
                <div>
                  <Title isDark={isDark}>{v.title}</Title>
                  <Sub isDark={isDark}>
                    {v.channel.name} • {v.viewCount} views
                  </Sub>
                  <p>{v.publishedAt}</p>
                </div>
              </Info>
            </Item>
          </Link>
        </li>
      ))}
    </List>
  )

  render() {
    return (
      <ThemeContext.Consumer>
        {({isDarkTheme, savedVideos}) => (
          <PageShell>
            <Wrap data-testid="savedVideos" isDark={isDarkTheme}>
              <Banner data-testid="banner" isDark={isDarkTheme}>
                <Heading isDark={isDarkTheme}>Saved Videos</Heading>
              </Banner>

              {savedVideos.length === 0 ? (
                <EmptyWrap>
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
                    alt="no saved videos"
                    style={{maxWidth: 360, width: '100%'}}
                  />
                  <h3>No saved videos found</h3>
                  <p>You can save your videos while watching them</p>
                </EmptyWrap>
              ) : (
                this.renderList(isDarkTheme, savedVideos)
              )}
            </Wrap>
          </PageShell>
        )}
      </ThemeContext.Consumer>
    )
  }
}

export default SavedVideos
