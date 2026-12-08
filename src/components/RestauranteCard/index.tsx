import { Link } from 'react-router-dom'
import styled from 'styled-components'
import { RestauranteType } from '../../models/Restaurante'
import { cores } from '../../styles'

const Card = styled.div`
  background-color: ${cores.branco};
  border: 1px solid ${cores.salmao};
  position: relative;
  display: flex;
  flex-direction: column;
`

const Imagem = styled.img`
  width: 100%;
  height: 217px;
  object-fit: cover;
  display: block;
`

const Tags = styled.div`
  position: absolute;
  top: 16px;
  right: 16px;
  display: flex;
  gap: 8px;
`

const Tag = styled.span`
  background-color: ${cores.salmao};
  color: ${cores.bege};
  font-size: 12px;
  font-weight: bold;
  padding: 6px 10px;
`

const Conteudo = styled.div`
  padding: 8px;
  display: flex;
  flex-direction: column;
  flex: 1;
`

const Cabecalho = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;

  h3 {
    font-size: 18px;
    font-weight: bold;
  }
`

const Nota = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 18px;
  font-weight: bold;
`

const Descricao = styled.p`
  font-size: 14px;
  line-height: 22px;
  margin-bottom: 16px;
  flex: 1;
`

const BotaoSaibaMais = styled(Link)`
  background-color: ${cores.salmao};
  color: ${cores.bege};
  font-size: 14px;
  font-weight: bold;
  padding: 4px 8px;
  display: inline-block;
  width: fit-content;
`

type Props = {
  restaurante: RestauranteType
}

const RestauranteCard = ({ restaurante }: Props) => (
  <Card>
    <Imagem src={restaurante.capa} alt={restaurante.titulo} />
    <Tags>
      {restaurante.destacado && <Tag>Destaque da semana</Tag>}
      <Tag>{restaurante.tipo}</Tag>
    </Tags>
    <Conteudo>
      <Cabecalho>
        <h3>{restaurante.titulo}</h3>
        <Nota>
          <span>{restaurante.avaliacao}</span>
          <span>⭐</span>
        </Nota>
      </Cabecalho>
      <Descricao>{restaurante.descricao}</Descricao>
      <BotaoSaibaMais to={`/restaurante/${restaurante.id}`}>Saiba mais</BotaoSaibaMais>
    </Conteudo>
  </Card>
)

export default RestauranteCard
