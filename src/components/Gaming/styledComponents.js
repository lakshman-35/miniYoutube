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

export const Grid = styled.ul`
  list-style: none;
  padding: 16px;
  margin: 0;
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
`

export const Card = styled.div`
  background: transparent;
  padding-bottom: 8px;
`

export const Thumb = styled.img`
  width: 100%;
  border-radius: 10px;
  display: block;
`

export const Title = styled.p`
  color: ${p => (p.isDark ? '#f9f9f9' : '#212121')};
  margin: 8px 0 4px 0;
  font-weight: 600;
`

export const Sub = styled.p`
  color: ${p => (p.isDark ? '#94a3b8' : '#64748b')};
  margin: 0;
  font-size: 12px;
`
