import { useEffect, useState } from 'react'
import styled from 'styled-components'
import Footer from '../../components/Footer'
import Logo from '../../components/Logo'
import RestauranteCard from '../../components/RestauranteCard'
import { RestauranteType } from '../../models/Restaurante'
import { Container, cores } from '../../styles'

const Hero = styled.header`
  background-color: ${cores.bege};
  padding: 40px 16px;
  text-align: center;
  margin-bottom: 80px;
`

const TituloHero = styled.h1`
  max-width: 540px;
  margin: 100px auto 0;
  font-size: 36px;
  font-weight: 900;
  line-height: 42px;
`

const ListaGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 80px;
  row-gap: 48px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`

const Home = () => {
  const [restaurantes, setRestaurantes] = useState<RestauranteType[]>([])

      useEffect(() => {
    const url = ['https://', 'api-ebac', '.vercel.app/api/efood/restaurantes'].join('')
    fetch(url)
      .then((res) => res.json())
      .then((dados) => setRestaurantes(dados))
  }, [])



  return (
    <>
      <Hero>
        <Logo />
        <TituloHero>Viva experiências gastronômicas no conforto da sua casa</TituloHero>
      </Hero>
      <Container>
        <ListaGrid>
          {restaurantes.map((restaurante) => (
            <RestauranteCard key={restaurante.id} restaurante={restaurante} />
          ))}
        </ListaGrid>
      </Container>
      <Footer />
    </>
  )
}

export default Home

