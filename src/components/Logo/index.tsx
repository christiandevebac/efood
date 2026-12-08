import styled from 'styled-components'
import { cores } from '../../styles'

const LogoBox = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: 2.5px solid ${cores.salmao};
  padding: 6px 14px;
  font-size: 28px;
  font-weight: 900;
  color: ${cores.salmao};
  letter-spacing: -1px;
`

const Logo = () => (
  <LogoBox>
    <span>efood</span>
    <span>🍴</span>
  </LogoBox>
)

export default Logo
