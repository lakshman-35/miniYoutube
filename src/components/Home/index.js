import {Link} from 'react-router-dom'
import {FaSearch} from 'react-icons/fa'
import {Component} from 'react'
import Cookies from 'js-cookie'
import LoaderView from '../LoaderView'
import FailureView from '../FailureView'
import PageShell from '../PageShell'

import ThemeContext from '../../context/ThemeContext'

import {
  HomeWrap,
  Banner,
  BannerLogo,
  BannerText,
  BannerClose,
  SearchRow,
  SearchInput,
  SearchBtn,
  VideosGrid,
  VideoCard,
  VideoThumb,
  VideoMeta,
  ChannelLogo,
  Title,
  MetaLine,
  NoVideosWrap,
  Button,
} from './styledComponents'

const apiStatus = {
  idle: 'IDLE',
  loading: 'LOADING',
  success: 'SUCCESS',
  error: 'ERROR',
}

class Home extends Component {
  state = {
    showBanner: true,
    search: '',
    status: apiStatus.idle,
    videos: [],
  }

  componentDidMount() {
    this.fetchVideos()
  }

  fetchVideos = async () => {
    this.setState({status: apiStatus.loading})
    const token = Cookies.get('jwt_token')
    const {search} = this.state
    const url = `https://apis.ccbp.in/videos/all?search=${search}`
    const options = {
      headers: {Authorization: `Bearer ${token}`},
      method: 'GET',
    }
    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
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
      this.setState({videos, status: apiStatus.success})
    } else {
      this.setState({status: apiStatus.error})
    }
  }

  onChangeSearch = e => this.setState({search: e.target.value})

  onClickSearch = () => this.fetchVideos()

  onCloseBanner = () => this.setState({showBanner: false})

  renderList = () => {
    const {videos} = this.state
    if (videos.length === 0) {
      return (
        <NoVideosWrap>
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
            alt="no videos"
            style={{maxWidth: 360, width: '100%'}}
          />
          <h3>No Search results found</h3>
          <p>Try different key words or remove search filter</p>
          <button
            onClick={() => this.setState({search: ''}, this.fetchVideos)}
            type="button"
            style={{
              backgroundColor: ' #3b82f6',
              width: '100px',
              height: '30px',
              cursor: 'pointer',
              borderRadius: '8px',
            }}
          >
            Retry
          </button>
        </NoVideosWrap>
      )
    }
    return (
      <VideosGrid>
        {videos.map(v => (
          <li key={v.id}>
            <Link to={`/videos/${v.id}`} style={{textDecoration: 'none'}}>
              <VideoCard>
                <VideoThumb src={v.thumbnailUrl} alt="video thumbnail" />
                <VideoMeta>
                  <ChannelLogo
                    src={v.channel.profileImageUrl}
                    alt="channel logo"
                  />
                  <div>
                    <Title>{v.title}</Title>
                    <MetaLine>
                      {v.channel.name} • {v.viewCount} views
                    </MetaLine>
                    <p>{v.publishedAt}</p>
                  </div>
                </VideoMeta>
              </VideoCard>
            </Link>
          </li>
        ))}
      </VideosGrid>
    )
  }

  render() {
    const {showBanner, search, status} = this.state
    return (
      <ThemeContext.Consumer>
        {({isDarkTheme}) => (
          <PageShell>
            <HomeWrap data-testid="home" isDark={isDarkTheme}>
              {showBanner && (
                <Banner data-testid="banner" isDark={isDarkTheme}>
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      gap: 12,
                    }}
                  >
                    <BannerLogo
                      src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                      alt="nxt watch logo"
                    />
                    <BannerText>
                      Buy Nxt Watch Premium prepaid plans with UPI
                    </BannerText>
                    <Button type="button">GET IT NOW</Button>
                  </div>
                  <BannerClose
                    data-testid="close"
                    onClick={this.onCloseBanner}
                    type="button"
                  >
                    ✕
                  </BannerClose>
                </Banner>
              )}

              <SearchRow>
                <SearchInput
                  type="search"
                  placeholder="Search"
                  value={search}
                  onChange={this.onChangeSearch}
                />
                <SearchBtn
                  type="button"
                  onClick={this.onClickSearch}
                  data-testid="searchButton"
                >
                  <FaSearch style={{marginLeft: '0px'}} />
                </SearchBtn>
              </SearchRow>

              {status === apiStatus.loading && <LoaderView />}
              {status === apiStatus.error && (
                <FailureView onRetry={this.fetchVideos} />
              )}
              {status === apiStatus.success && this.renderList()}
            </HomeWrap>
          </PageShell>
        )}
      </ThemeContext.Consumer>
    )
  }
}

export default Home
