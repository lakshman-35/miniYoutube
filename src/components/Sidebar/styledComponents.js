import styled from 'styled-components'

export const Aside = styled.aside`
  width: 240px;
  min-height: calc(100vh - 64px);
  background-color: ${p => (p.isDark ? '#0f0f0f' : '#f9f9f9')};
  padding: 16px;
  position: sticky;
  top: 64px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  @media (max-width: 767px) {
    display: none;
  }
`

export const NavList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 8px;
  text-decoration: none;
`

export const NavItem = styled.div`
  padding: 10px 12px;
  border-radius: 6px;
  color: ${p => (p.isDark ? '#f9f9f9' : '#212121')};
  &:hover {
    background: ${p => (p.isDark ? '#181818' : '#ebebeb')};
  }
  text-decoration: none;
`

export const SocialBox = styled.div``

export const SocialTitle = styled.p`
  color: ${p => (p.isDark ? '#e2e8f0' : '#616e7c')};
  font-weight: 700;
  margin: 12px 0;
`

export const SocialIcons = styled.div`
  display: flex;
  gap: 12px;
  margin-bottom: 10px;
`

export const SocialImg = styled.img`
  height: 26px;
`
