import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import styled from 'styled-components'
import Footer from '../../components/Footer'
import Logo from '../../components/Logo'
import ProdutoCard from '../../components/ProdutoCard'
import { RestauranteType } from '../../models/Restaurante'
import { Container, cores } from '../../styles'

const HeaderPerfil = styled.header`
  background-color: ${cores.bege};
  padding: 40px 0;
`

const HeaderConteudo = styled(Container)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 18px;
  font-weight: 900;

  a {
    color: ${cores.salmao};
  }
`

const Banner = styled.div<{ capa: string }>`
  height: 280px;
  background-image: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)),
    url(${(props) => props.capa});
  background-size: cover;
  background-position: center;
  color: ${cores.branco};
  padding: 25px 0 32px;
  margin-bottom: 56px;

  ${Container} {
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  span {
    font-size: 32px;
    font-weight: 100;
  }

  h2 {
    font-size: 32px;
    font-weight: 900;
  }
`

const PratosGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`

const Perfil = () => {
  const { id } = useParams()
  const [restaurante, setRestaurante] = useState<RestauranteType>()

  useEffect(() => {
    const endpoint = 'https://' + `api-ebac.vercel.app/api/efood/restaurantes/${id}`
    fetch(endpoint)
      .then((res) => res.json())
      .then((dados) => setRestaurante(dados))
  }, [id])

  if (!restaurante) {
    return <Container>Carregando...</Container>
  }

  return (
    <>
      <HeaderPerfil>
        <HeaderConteudo>
          <Link to="/">Restaurantes</Link>
          <Logo />
          <span>0 produto(s) no carrinho</span>
        </HeaderConteudo>
      </HeaderPerfil>
      <Banner capa={restaurante.capa}>
        <Container>
          <span>{restaurante.tipo}</span>
          <h2>{restaurante.titulo}</h2>
        </Container>
      </Banner>
      <Container>
        <PratosGrid>
          {restaurante.cardapio.map((prato) => (
            <ProdutoCard key={prato.id} prato={prato} />
          ))}
        </PratosGrid>
      </Container>
      <Footer />
    </>
  )
}

export default Perfil
