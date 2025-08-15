import {Component} from 'react'
import Cookies from 'js-cookie'
import ReactPlayer from 'react-player'
import {formatDistanceToNow} from 'date-fns'
import {AiOutlineLike, AiOutlineDislike} from 'react-icons/ai'
import LoaderView from '../LoaderView'
import FailureView from '../FailureView'
import PageShell from '../PageShell'
import ThemeContext from '../../context/ThemeContext'
import {
  Wrap,
  PlayerWrap,
  Title,
  Row,
  StatText,
  ButtonsRow,
  ActionBtn,
  Hr,
  ChannelRow,
  ChannelLogo,
  ChannelMeta,
  ChannelDesc,
  Titles,
} from './styledComponents'

const S = {LOADING: 'LOADING', SUCCESS: 'SUCCESS', ERROR: 'ERROR'}

class VideoItemDetails extends Component {
  state = {
    status: S.LOADING,
    details: null,
    like: false,
    dislike: false,
    saved: false,
  }

  componentDidMount() {
    this.fetchDetails()
  }

  fetchDetails = async () => {
    this.setState({status: S.LOADING})
    const {match} = this.props
    const {id} = match.params
    const token = Cookies.get('jwt_token')
    const options = {headers: {Authorization: `Bearer ${token}`}}
    const res = await fetch(`https://apis.ccbp.in/videos/${id}`, options)
    if (res.ok) {
      const data = await res.json()
      const v = data.video_details
      const details = {
        id: v.id,
        title: v.title,
        videoUrl: v.video_url,
        thumbnailUrl: v.thumbnail_url,
        viewCount: v.view_count,
        publishedAt: v.published_at,
        description: v.description,
        channel: {
          name: v.channel.name,
          profileImageUrl: v.channel.profile_image_url,
          subscriberCount: v.channel.subscriber_count,
        },
      }
      this.setState({details, status: S.SUCCESS})
    } else {
      this.setState({status: S.ERROR})
    }
  }

  onLike = () =>
    this.setState(prev => ({
      like: !prev.like,
      dislike: prev.like ? prev.dislike : false,
    }))

  onDislike = () =>
    this.setState(prev => ({
      dislike: !prev.dislike,
      like: prev.dislike ? prev.like : false,
    }))

  onSave = (addVideo, removeVideo) => {
    this.setState(
      prev => ({saved: !prev.saved}),
      () => {
        const {saved, details} = this.state
        if (saved) addVideo(details)
        else removeVideo(details.id)
      },
    )
  }

  render() {
    const {status, details, like, dislike, saved} = this.state

    return (
      <ThemeContext.Consumer>
        {({isDarkTheme, addVideo, removeVideo}) => (
          <PageShell>
            <Wrap data-testid="videoItemDetails" isDark={isDarkTheme}>
              {status === S.LOADING && <LoaderView />}
              {status === S.ERROR && (
                <FailureView onRetry={this.fetchDetails} />
              )}
              {status === S.SUCCESS && details && (
                <>
                  <PlayerWrap>
                    <ReactPlayer url={details.videoUrl} width="100%" controls />
                  </PlayerWrap>

                  <Title isDark={isDarkTheme}>{details.title}</Title>

                  <Row>
                    <StatText isDark={isDarkTheme}>
                      {details.viewCount} views •{' '}
                      {formatDistanceToNow(new Date(details.publishedAt))} ago
                    </StatText>

                    <ButtonsRow>
                      <ActionBtn
                        type="button"
                        onClick={this.onLike}
                        active={like}
                        activecolor="#2563eb"
                        inactivecolor="#64748b"
                      >
                        <AiOutlineLike /> Like
                      </ActionBtn>
                      <ActionBtn
                        type="button"
                        onClick={this.onDislike}
                        active={dislike}
                        activecolor="#2563eb"
                        inactivecolor="#64748b"
                      >
                        <AiOutlineDislike /> Dislike
                      </ActionBtn>
                      <ActionBtn
                        type="button"
                        onClick={() => this.onSave(addVideo, removeVideo)}
                        active={saved}
                        activecolor="#2563eb"
                        inactivecolor="#64748b"
                      >
                        {saved ? 'Saved' : 'Save'}
                      </ActionBtn>
                    </ButtonsRow>
                  </Row>

                  <Hr isDark={isDarkTheme} />

                  <ChannelRow>
                    <ChannelLogo
                      src={details.channel.profileImageUrl}
                      alt="channel logo"
                    />
                    <ChannelMeta>
                      <Titles as="p" isDark={isDarkTheme}>
                        {details.channel.name}
                      </Titles>
                      <StatText isDark={isDarkTheme}>
                        {details.channel.subscriberCount} subscribers
                      </StatText>
                      <ChannelDesc isDark={isDarkTheme}>
                        {details.description}
                      </ChannelDesc>
                    </ChannelMeta>
                  </ChannelRow>
                </>
              )}
            </Wrap>
          </PageShell>
        )}
      </ThemeContext.Consumer>
    )
  }
}

export default VideoItemDetails
