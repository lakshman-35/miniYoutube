import styled from 'styled-components'

export const Wrap = styled.div`
  background-color: ${p => (p.isDark ? '#0f0f0f' : '#f9f9f9')};
  min-height: calc(100vh - 64px);
`

export const Banner = styled.div`
  padding: 16px;
  border-bottom: 1px solid ${p => (p.isDark ? '#313131' : '#ebebeb')};
`

export const Heading = styled.h2`
  margin: 0;
  color: ${p => (p.isDark ? '#f9f9f9' : '#212121')};
`

export const EmptyWrap = styled.div`
  text-align: center;
  padding: 24px;
`

export const List = styled.ul`
  list-style: none;
  padding: 16px;
  margin: 0;
  display: grid;
  gap: 16px;
`

export const Item = styled.div`
  display: grid;
  gap: 10px;
  border-bottom: 1px solid ${p => (p.isDark ? '#313131' : '#e2e8f0')};
  padding-bottom: 12px;

  @media (min-width: 768px) {
    grid-template-columns: 360px 1fr;
  }
`

export const Thumb = styled.img`
  width: 100%;
  border-radius: 8px;
`

export const Info = styled.div`
  display: grid;
  grid-template-columns: 36px 1fr;
  gap: 10px;
`

export const Title = styled.p`
  color: ${p => (p.isDark ? '#f9f9f9' : '#212121')};
  font-weight: 600;
  margin: 0 0 4px 0;
`

export const Sub = styled.p`
  color: ${p => (p.isDark ? '#94a3b8' : '#64748b')};
  margin: 0;
  font-size: 12px;
`
