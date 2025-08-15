import styled from 'styled-components'

export const Wrap = styled.div`
  background-color: ${p => (p.isDark ? '#0f0f0f' : '#f9f9f9')};
  min-height: calc(100vh - 64px);
  padding-bottom: 40px;
`

export const PlayerWrap = styled.div`
  width: 100%;
  max-width: 960px;
  margin: 0 auto;
  padding: 16px;

  iframe,
  video {
    display: block;
    width: 100% !important;
  }
`

export const Title = styled.p`
  color: ${p => (p.isDark ? '#f9f9f9' : '#212121')};
  margin: 8px 50px;
  font-size: 18px;
  font-weight: 500;
`

export const Row = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 0 50px;
  flex-wrap: wrap;
`

export const StatText = styled.p`
  margin: 0;
  color: ${p => (p.isDark ? '#94a3b8' : '#64748b')};
  font-size: 14px;
`

export const ButtonsRow = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;
`

export const ActionBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  border: none;
  background: transparent;
  color: ${p => (p.active ? p.activecolor : p.inactivecolor)};
  cursor: pointer;
  font-size: 14px;
  padding: 4px 8px;
`

export const Hr = styled.hr`
  border: none;
  border-top: 1px solid ${p => (p.isDark ? '#313131' : '#e2e8f0')};
  margin: 12px 16px;
`

export const ChannelRow = styled.div`
  display: grid;
  grid-template-columns: 48px 1fr;
  gap: 12px;
  padding: 0 16px;
  align-items: flex-start;
`

export const ChannelLogo = styled.img`
  height: 48px;
  width: 48px;
  border-radius: 50%;
`

export const ChannelMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`

export const ChannelDesc = styled.p`
  color: ${p => (p.isDark ? '#e2e8f0' : '#475569')};
  font-size: 14px;
  line-height: 1.4;
`
export const Titles = styled.p`
  color: ${p => (p.isDark ? '#f9f9f9' : '#212121')};
  margin: 8px 0px;
  font-size: 18px;
  font-weight: 500;
`
