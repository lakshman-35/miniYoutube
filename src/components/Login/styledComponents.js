import styled from 'styled-components'

export const LoginContainer = styled.div`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
`

export const LoginCard = styled.form`
  background-color: #fff;
  padding: 32px;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  width: 350px;
  box-shadow: 0px 4px 16px rgba(0, 0, 0, 0.1);
`

export const Label = styled.label`
  font-size: 12px;
  color: #7e858e;
  margin-top: 16px;
`

export const Input = styled.input`
  padding: 8px;
  border: 1px solid #cbd5e1;
  border-radius: 4px;
  margin-top: 4px;
`

export const Button = styled.button`
  margin-top: 24px;
  padding: 8px;
  background-color: #3b82f6;
  color: #ffffff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
`

export const ErrorMsg = styled.p`
  color: red;
  font-size: 12px;
  margin-top: 8px;
`
export const LogoImg = styled.img`
  height: 32px;
  width: 150px;
  margin-bottom: 15px;
  display: flex;

  align-self: center;
`
