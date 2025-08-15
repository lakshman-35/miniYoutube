import styled from 'styled-components'

export const HeaderBar = styled.header`
  width: 100%;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  background-color: ${props => (props.isDark ? '#181818' : '#ffffff')};
  border-bottom: 1px solid ${props => (props.isDark ? '#313131' : '#ebebeb')};
`

export const Left = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`

export const LogoImg = styled.img`
  height: 32px;
`

export const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`

export const ThemeBtn = styled.button`
  border: none;
  background: transparent;
  font-size: 20px;
  cursor: pointer;
`

export const ProfileImg = styled.img`
  height: 28px;
  width: 28px;
  border-radius: 50%;
  cursor: pointer;
`

export const LogoutBtn = styled.button`
  padding: 6px 12px;
  border-radius: 4px;
  border: 1px solid #3b82f6;
  background: transparent;
  color: #3b82f6;
  cursor: pointer;
`

export const PopupCard = styled.div`
  background-color: ${props => (props.isDark ? '#181818' : '#ffffff')};
  color: ${props => (props.isDark ? '#f9f9f9' : '#212121')};
  padding: 20px;
  border-radius: 8px;
  width: 320px;
`

export const PopupActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 16px;
`

export const PopupButtonOutline = styled.button`
  background: transparent;
  border: 1px solid #616e7c;
  color: #616e7c;
  padding: 6px 12px;
  border-radius: 4px;
  cursor: pointer;
`

export const PopupButtonSolid = styled.button`
  background: #3b82f6;
  border: none;
  color: #ffffff;
  padding: 6px 12px;
  border-radius: 4px;
  cursor: pointer;
`
