import styled from 'styled-components'
import { cores } from '../../styles'
import Logo from '../Logo'

const FooterContainer = styled.footer`
  background-color: ${cores.bege};
  padding: 40px 16px;
  text-align: center;
  margin-top: 80px;
`

const RedesSociais = styled.div`
  display: flex;
  justify-content: center;
  gap: 8px;
  margin: 32px 0 60px;

  a {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background-color: ${cores.salmao};
    color: ${cores.bege};
    font-size: 13px;
    font-weight: bold;
  }
`

const TextoRodape = styled.p`
  max-width: 480px;
  margin: 0 auto;
  font-size: 10px;
  line-height: 1.4;
`

const Footer = () => (
  <FooterContainer>
    <Logo />
    <RedesSociais>
      <a href="#instagram" aria-label="Instagram">IG</a>
      <a href="#facebook" aria-label="Facebook">FB</a>
      <a href="#twitter" aria-label="Twitter">TW</a>
    </RedesSociais>
    <TextoRodape>
      A efood é uma plataforma para divulgação de estabelecimentos, a responsabilidade pela entrega, qualidade dos produtos é toda do estabelecimento contratado.
    </TextoRodape>
  </FooterContainer>
)

export default Footer
