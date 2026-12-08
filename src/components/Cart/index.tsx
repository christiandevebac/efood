import { useDispatch, useSelector } from 'react-redux'
import styled from 'styled-components'
import { formataPreco } from '../../pages/Perfil'
import { RootReducer } from '../../store'
import { close, remove } from '../../store/reducers/carrinho'
import { cores } from '../../styles'

const CartContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: none;
  justify-content: flex-end;
  z-index: 1001;

  &.is-open {
    display: flex;
  }
`

const Overlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.8);
`

const Sidebar = styled.aside`
  background-color: ${cores.salmao};
  z-index: 1;
  padding: 32px 8px 0;
  max-width: 360px;
  width: 100%;
  color: ${cores.bege};
  overflow-y: auto;
`

const CartItem = styled.li`
  display: flex;
  background-color: ${cores.bege};
  color: ${cores.salmao};
  padding: 8px 8px 12px;
  position: relative;
  margin-bottom: 16px;

  img {
    width: 80px;
    height: 80px;
    object-fit: cover;
    margin-right: 8px;
  }

  h3 {
    font-size: 18px;
    font-weight: 900;
    margin-bottom: 16px;
  }

  span {
    display: block;
    font-size: 14px;
  }

  button {
    position: absolute;
    bottom: 8px;
    right: 8px;
    background: transparent;
    border: none;
    cursor: pointer;
    font-size: 16px;
    color: ${cores.salmao};
  }
`

const Prices = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  font-weight: bold;
  margin: 40px 0 16px;
`

const BotaoContinuar = styled.button`
  background-color: ${cores.bege};
  color: ${cores.salmao};
  border: none;
  width: 100%;
  padding: 4px 0;
  font-size: 14px;
  font-weight: bold;
  cursor: pointer;
`

const EmptyText = styled.p`
  text-align: center;
  font-size: 14px;
  line-height: 22px;
`

const Cart = () => {
  const { isOpen, items } = useSelector((state: RootReducer) => state.carrinho)
  const dispatch = useDispatch()

  const fecharCarrinho = () => {
    dispatch(close())
  }

  const removerItem = (id: number) => {
    dispatch(remove(id))
  }

  const getPrecoTotal = () => {
    return items.reduce((acumulador, valorAtual) => {
      return (acumulador += valorAtual.preco)
    }, 0)
  }

  return (
    <CartContainer className={isOpen ? 'is-open' : ''}>
      <Overlay onClick={fecharCarrinho} />
      <Sidebar>
        {items.length > 0 ? (
          <>
            <ul>
              {items.map((item, index) => (
                <CartItem key={`${item.id}-${index}`}>
                  <img src={item.foto} alt={item.nome} />
                  <div>
                    <h3>{item.nome}</h3>
                    <span>{formataPreco(item.preco)}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => removerItem(item.id)}
                    title="Remover item"
                  >
                    🗑️
                  </button>
                </CartItem>
              ))}
            </ul>
            <Prices>
              <span>Valor total</span>
              <span>{formataPreco(getPrecoTotal())}</span>
            </Prices>
            <BotaoContinuar type="button">
              Continuar com a entrega
            </BotaoContinuar>
          </>
        ) : (
          <EmptyText>
            O carrinho está vazio, adicione pelo menos um produto para continuar com a compra.
          </EmptyText>
        )}
      </Sidebar>
    </CartContainer>
  )
}

export default Cart
