import styled from 'styled-components'
import { Prato } from '../../models/Restaurante'
import { cores } from '../../styles'

const Card = styled.div`
  background-color: ${cores.salmao};
  color: ${cores.bege};
  padding: 8px;
  display: flex;
  flex-direction: column;

  img {
    width: 100%;
    height: 167px;
    object-fit: cover;
    display: block;
  }

  h4 {
    font-size: 16px;
    font-weight: 900;
    margin: 8px 0;
  }

  p {
    font-size: 14px;
    line-height: 22px;
    margin-bottom: 8px;
    flex: 1;
  }
`

const BotaoAdicionar = styled.button`
  background-color: ${cores.bege};
  color: ${cores.salmao};
  border: none;
  width: 100%;
  padding: 4px 0;
  font-size: 14px;
  font-weight: bold;
  cursor: pointer;
`

type Props = {
  prato: Prato
  aoClicar: () => void
}

const ProdutoCard = ({ prato, aoClicar }: Props) => {
  const getDescricao = (texto: string) => {
    if (texto.length > 165) {
      return texto.slice(0, 162) + '...'
    }
    return texto
  }

  return (
    <Card>
      <img src={prato.foto} alt={prato.nome} />
      <h4>{prato.nome}</h4>
      <p>{getDescricao(prato.descricao)}</p>
      <BotaoAdicionar type="button" onClick={aoClicar}>
        Mais detalhes
      </BotaoAdicionar>
    </Card>
  )
}

export default ProdutoCard
