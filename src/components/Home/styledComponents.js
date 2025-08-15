import styled from 'styled-components'

export const HomeWrap = styled.div`
  background-color: ${p => (p.isDark ? '#181818' : '#f9f9f9')};
  padding-bottom: 40px;
`

export const Banner = styled.div`
  display: ${p => (p.hidden ? 'none' : 'flex')};
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 16px;
  background-image: url('https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png');
  background-size: cover;
  border-bottom: 1px solid ${p => (p.isDark ? '#313131' : '#e2e8f0')};
`

export const BannerLogo = styled.img`
  height: 32px;
  width: 150px;
`

export const BannerText = styled.p`
  color: #231f20;
  font-weight: 600;
`

export const BannerClose = styled.button`
  border: 1px solid #231f20;
  background: transparent;
  border-radius: 4px;
  padding: 2px 8px;
  cursor: pointer;
`

export const SearchRow = styled.div`
  display: flex;
  gap: 8px;
  padding: 16px;
`

export const SearchInput = styled.input`
  flex: 1;
  padding: 10px;
  border: 1px solid #cbd5e1;
  border-radius: 4px;
  background-color: #ffffff;
`

export const SearchBtn = styled.button`
  padding: 10px 14px;
  border-radius: 4px;
  border: 1px solid #cbd5e1;
  background-color: #f1f5f9;
  cursor: pointer;
`

export const VideosGrid = styled.ul`
  list-style: none;
  padding: 16px;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 16px;
`

export const VideoCard = styled.div`
  background-color: transparent;
`

export const VideoThumb = styled.img`
  width: 100%;
  border-radius: 8px;
  display: block;
`

export const VideoMeta = styled.div`
  display: grid;
  grid-template-columns: 36px 1fr;
  gap: 10px;
  margin-top: 8px;
`

export const ChannelLogo = styled.img`
  width: 36px;
  height: 36px;
  border-radius: 50%;
`

export const Title = styled.p`
  color: #212121;
  font-weight: 600;
  margin: 0 0 4px 0;
`

export const MetaLine = styled.p`
  color: #64748b;
  font-size: 12px;
  margin: 0;
`

export const NoVideosWrap = styled.div`
  text-align: center;
  padding: 24px;
`
export const Button = styled.button`
  height: 35px;
  width: 150px;
  cursor: pointer;
`
