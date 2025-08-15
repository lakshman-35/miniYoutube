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
  Grid,
  Card,
  Thumb,
  Title,
  Sub,
} from './styledComponents'

const S = {LOADING: 'LOADING', SUCCESS: 'SUCCESS', ERROR: 'ERROR'}

class Gaming extends Component {
  state = {status: S.LOADING, videos: []}

  componentDidMount() {
    this.fetchData()
  }

  fetchData = async () => {
    this.setState({status: S.LOADING})
    const token = Cookies.get('jwt_token')
    const options = {headers: {Authorization: `Bearer ${token}`}}
    const res = await fetch('https://apis.ccbp.in/videos/gaming', options)
    if (res.ok) {
      const data = await res.json()
      const videos = data.videos.map(v => ({
        id: v.id,
        title: v.title,
        thumbnailUrl: v.thumbnail_url,
        viewCount: v.view_count,
      }))
      this.setState({videos, status: S.SUCCESS})
    } else {
      this.setState({status: S.ERROR})
    }
  }

  renderGrid = isDark => {
    const {videos} = this.state
    return (
      <Grid>
        {videos.map(v => (
          <li key={v.id}>
            <Link to={`/videos/${v.id}`} style={{textDecoration: 'none'}}>
              <Card isDark={isDark}>
                <Thumb src={v.thumbnailUrl} alt="video thumbnail" />
                <Title isDark={isDark}>{v.title}</Title>
                <Sub isDark={isDark}>{v.viewCount} Watching Worldwide</Sub>
              </Card>
            </Link>
          </li>
        ))}
      </Grid>
    )
  }

  render() {
    const {status} = this.state
    return (
      <ThemeContext.Consumer>
        {({isDarkTheme}) => (
          <PageShell>
            <Wrap data-testid="gaming" isDark={isDarkTheme}>
              <Banner data-testid="banner" isDark={isDarkTheme}>
                <Heading isDark={isDarkTheme}>Gaming</Heading>
              </Banner>
              {status === S.LOADING && <LoaderView />}
              {status === S.ERROR && <FailureView onRetry={this.fetchData} />}
              {status === S.SUCCESS && this.renderGrid(isDarkTheme)}
            </Wrap>
          </PageShell>
        )}
      </ThemeContext.Consumer>
    )
  }
}

export default Gaming
