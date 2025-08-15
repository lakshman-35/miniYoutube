import {Component} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import LoaderView from '../LoaderView'
import FailureView from '../FailureView'
import PageShell from '../PageShell'
import ThemeContext from '../../context/ThemeContext'
import {
  Wrap,
  Banner,
  Heading,
  List,
  Item,
  Thumb,
  Info,
  Title,
  Sub,
} from './styledComponents'

const S = {LOADING: 'LOADING', SUCCESS: 'SUCCESS', ERROR: 'ERROR'}

class Trending extends Component {
  state = {status: S.LOADING, videos: []}

  componentDidMount() {
    this.fetchData()
  }

  fetchData = async () => {
    this.setState({status: S.LOADING})
    const token = Cookies.get('jwt_token')
    const options = {headers: {Authorization: `Bearer ${token}`}}
    const res = await fetch('https://apis.ccbp.in/videos/trending', options)
    if (res.ok) {
      const data = await res.json()
      const videos = data.videos.map(v => ({
        id: v.id,
        title: v.title,
        thumbnailUrl: v.thumbnail_url,
        viewCount: v.view_count,
        publishedAt: v.published_at,
        channel: {
          name: v.channel.name,
          profileImageUrl: v.channel.profile_image_url,
        },
      }))
      this.setState({videos, status: S.SUCCESS})
    } else {
      this.setState({status: S.ERROR})
    }
  }

  renderList = isDark => {
    const {videos} = this.state
    return (
      <List>
        {videos.map(v => (
          <li key={v.id}>
            <Link to={`/videos/${v.id}`} style={{textDecoration: 'none'}}>
              <Item isDark={isDark}>
                <Thumb src={v.thumbnailUrl} alt="video thumbnail" />
                <Info>
                  <img
                    src={v.channel.profileImageUrl}
                    alt="channel logo"
                    style={{height: 36, width: 36, borderRadius: '50%'}}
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
  }

  render() {
    const {status} = this.state
    return (
      <ThemeContext.Consumer>
        {({isDarkTheme}) => (
          <PageShell>
            <Wrap data-testid="trending" isDark={isDarkTheme}>
              <Banner data-testid="banner" isDark={isDarkTheme}>
                <Heading isDark={isDarkTheme}>Trending</Heading>
              </Banner>
              {status === S.LOADING && <LoaderView />}
              {status === S.ERROR && <FailureView onRetry={this.fetchData} />}
              {status === S.SUCCESS && this.renderList(isDarkTheme)}
            </Wrap>
          </PageShell>
        )}
      </ThemeContext.Consumer>
    )
  }
}

export default Trending
