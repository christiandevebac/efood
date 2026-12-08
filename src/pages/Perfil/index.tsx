import { MouseEvent, useEffect, useState } from 'react'

import { useDispatch, useSelector } from 'react-redux'
import { Link, useParams } from 'react-router-dom'
import styled from 'styled-components'
import Footer from '../../components/Footer'
import Logo from '../../components/Logo'
import ProdutoCard from '../../components/ProdutoCard'
import { Prato, RestauranteType } from '../../models/Restaurante'
import { RootReducer } from '../../store'
import { add, open } from '../../store/reducers/carrinho'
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

const BotaoCarrinho = styled.span`
  cursor: pointer;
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

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 16px;
`

const ModalConteudo = styled.div`
  background-color: ${cores.salmao};
  color: ${cores.branco};
  max-width: 1024px;
  width: 100%;
  padding: 32px;
  position: relative;
  display: flex;
  gap: 24px;

  @media (max-width: 768px) {
    flex-direction: column;
  }

  > img {
    width: 280px;
    height: 280px;
    object-fit: cover;

    @media (max-width: 768px) {
      width: 100%;
      height: 200px;
    }
  }
`

const BotaoFechar = styled.button`
  position: absolute;
  top: 8px;
  right: 8px;
  background: transparent;
  border: none;
  color: ${cores.branco};
  font-size: 20px;
  font-weight: bold;
  cursor: pointer;
  padding: 4px 8px;
`

const ModalInfo = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  h3 {
    font-size: 18px;
    font-weight: 900;
    margin-bottom: 16px;
  }

  p {
    font-size: 14px;
    line-height: 22px;
    margin-bottom: 16px;
  }
`

const BotaoComprar = styled.button`
  background-color: ${cores.bege};
  color: ${cores.salmao};
  border: none;
  padding: 4px 12px;
  font-size: 14px;
  font-weight: bold;
  cursor: pointer;
  width: fit-content;
`

export const formataPreco = (preco = 0) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(preco)
}

const Perfil = () => {
  const { id } = useParams()
  const [restaurante, setRestaurante] = useState<RestauranteType>()
  const [pratoSelecionado, setPratoSelecionado] = useState<Prato | null>(null)

  const dispatch = useDispatch()
  const { items } = useSelector((state: RootReducer) => state.carrinho)

  useEffect(() => {
    const url = ['https://', 'api-ebac', `.vercel.app/api/efood/restaurantes/${id}`].join('')
    fetch(url)
      .then((res) => res.json())
      .then((dados) => setRestaurante(dados))
  }, [id])

  const adicionarAoCarrinho = (prato: Prato) => {
    dispatch(add(prato))
    setPratoSelecionado(null)
    dispatch(open())
  }

  if (!restaurante) {
    return <Container>Carregando...</Container>
  }

  return (
    <>
      <HeaderPerfil>
        <HeaderConteudo>
          <Link to="/">Restaurantes</Link>
          <Logo />
          <BotaoCarrinho onClick={() => dispatch(open())}>
            {items.length} produto(s) no carrinho
          </BotaoCarrinho>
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
            <ProdutoCard
              key={prato.id}
              prato={prato}
              aoClicar={() => setPratoSelecionado(prato)}
            />
          ))}
        </PratosGrid>
      </Container>

      {pratoSelecionado && (
        <ModalOverlay onClick={() => setPratoSelecionado(null)}>
          <ModalConteudo onClick={(e: MouseEvent) => e.stopPropagation()}>
            <BotaoFechar type="button" onClick={() => setPratoSelecionado(null)}>
              ✕
            </BotaoFechar>
            <img src={pratoSelecionado.foto} alt={pratoSelecionado.nome} />
            <ModalInfo>
              <div>
                <h3>{pratoSelecionado.nome}</h3>
                <p>{pratoSelecionado.descricao}</p>
                <p>Serve: {pratoSelecionado.porcao}</p>
              </div>
              <BotaoComprar
                type="button"
                onClick={() => adicionarAoCarrinho(pratoSelecionado)}
              >
                Adicionar ao carrinho - {formataPreco(pratoSelecionado.preco)}
              </BotaoComprar>
            </ModalInfo>
          </ModalConteudo>
        </ModalOverlay>
      )}
      

      <Footer />
    </>
  )
}

export default Perfil
