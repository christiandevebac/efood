import { useFormik } from 'formik'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import styled from 'styled-components'
import * as Yup from 'yup'
import { formataPreco } from '../../pages/Perfil'
import { RootReducer } from '../../store'
import { clear, close, remove } from '../../store/reducers/carrinho'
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
  padding: 32px 8px 24px;
  max-width: 360px;
  width: 100%;
  color: ${cores.bege};
  overflow-y: auto;

  h3 {
    font-size: 16px;
    font-weight: bold;
    margin-bottom: 16px;
  }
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

  h4 {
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

const BotaoAcao = styled.button`
  background-color: ${cores.bege};
  color: ${cores.salmao};
  border: none;
  width: 100%;
  padding: 6px 0;
  font-size: 14px;
  font-weight: bold;
  cursor: pointer;
  margin-bottom: 8px;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`

const EmptyText = styled.p`
  text-align: center;
  font-size: 14px;
  line-height: 22px;
`

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 8px;

  label {
    font-size: 14px;
    font-weight: bold;
    margin-bottom: 8px;
  }

  input {
    background-color: ${cores.bege};
    border: 1px solid ${cores.bege};
    height: 32px;
    padding: 0 8px;
    font-size: 14px;
    font-weight: bold;
    color: #4b4b4b;

    &.error {
      border: 2px solid #8b0000;
    }
  }
`

const Row = styled.div`
  display: flex;
  gap: 34px;

  ${InputGroup} {
    flex: 1;
  }
`

const RowPagamento = styled.div`
  display: flex;
  gap: 30px;

  ${InputGroup}:first-child {
    flex: 3;
  }

  ${InputGroup}:last-child {
    flex: 1;
  }
`

const BotoesForm = styled.div`
  margin-top: 24px;
`

const TextoConfirmacao = styled.p`
  font-size: 14px;
  line-height: 22px;
  margin-bottom: 24px;
`
type Etapa = 'carrinho' | 'entrega' | 'pagamento' | 'confirmacao'

const Cart = () => {
  const { isOpen, items } = useSelector((state: RootReducer) => state.carrinho)
  const dispatch = useDispatch()

  const [etapa, setEtapa] = useState<Etapa>('carrinho')
  const [orderId, setOrderId] = useState('')
  const [enviando, setEnviando] = useState(false)

  const getPrecoTotal = () => {
    return items.reduce((acumulador, valorAtual) => {
      return (acumulador += valorAtual.preco)
    }, 0)
  }

  const fecharCarrinho = () => {
    dispatch(close())
    if (etapa === 'confirmacao') {
      setEtapa('carrinho')
      setOrderId('')
    }
  }

  const removerItem = (id: number) => {
    dispatch(remove(id))
  }

  const formEntrega = useFormik({
    initialValues: {
      receiver: '',
      address: '',
      city: '',
      zipCode: '',
      number: '',
      complement: ''
    },
    validationSchema: Yup.object({
      receiver: Yup.string().min(3, 'Nome inválido').required('Campo obrigatório'),
      address: Yup.string().min(5, 'Endereço inválido').required('Campo obrigatório'),
      city: Yup.string().min(3, 'Cidade inválida').required('Campo obrigatório'),
      zipCode: Yup.string().min(8, 'CEP inválido').required('Campo obrigatório'),
      number: Yup.string().required('Campo obrigatório')
    }),
    onSubmit: () => {
      setEtapa('pagamento')
    }
  })

  const formPagamento = useFormik({
    initialValues: {
      cardName: '',
      cardNumber: '',
      cardCode: '',
      expiresMonth: '',
      expiresYear: ''
    },
    validationSchema: Yup.object({
      cardName: Yup.string().min(3, 'Nome inválido').required('Campo obrigatório'),
      cardNumber: Yup.string().min(13, 'Número inválido').required('Campo obrigatório'),
      cardCode: Yup.string().min(3, 'CVV inválido').required('Campo obrigatório'),
      expiresMonth: Yup.string().min(1, 'Mês inválido').required('Campo obrigatório'),
      expiresYear: Yup.string().min(2, 'Ano inválido').required('Campo obrigatório')
    }),
    onSubmit: async (values) => {
      setEnviando(true)
      const checkoutUrl = ['https://', 'api-ebac', '.vercel.app/api/efood/checkout'].join('')

      try {
        const resposta = await fetch(checkoutUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            products: items.map((item) => ({
              id: item.id,
              price: item.preco
            })),
            delivery: {
              receiver: formEntrega.values.receiver,
              address: {
                description: formEntrega.values.address,
                city: formEntrega.values.city,
                zipCode: formEntrega.values.zipCode,
                number: Number(formEntrega.values.number),
                complement: formEntrega.values.complement
              }
            },
            payment: {
              card: {
                name: values.cardName,
                number: values.cardNumber,
                code: Number(values.cardCode),
                expires: {
                  month: Number(values.expiresMonth),
                  year: Number(values.expiresYear)
                }
              }
            }
          })
        })

        const dados = await resposta.json()
        setOrderId(dados.orderId)
        dispatch(clear())
        formEntrega.resetForm()
        formPagamento.resetForm()
        setEtapa('confirmacao')
      } finally {
        setEnviando(false)
      }
    }
  })

  const checkErroEntrega = (campo: keyof typeof formEntrega.values) => {
    return formEntrega.touched[campo] && formEntrega.errors[campo] ? 'error' : ''
  }

  const checkErroPagamento = (campo: keyof typeof formPagamento.values) => {
    return formPagamento.touched[campo] && formPagamento.errors[campo] ? 'error' : ''
  }

  return (
    <CartContainer className={isOpen ? 'is-open' : ''}>
      <Overlay onClick={fecharCarrinho} />
      <Sidebar>
        {etapa === 'carrinho' && (
          <>
            {items.length > 0 ? (
              <>
                <ul>
                  {items.map((item, index) => (
                    <CartItem key={`${item.id}-${index}`}>
                      <img src={item.foto} alt={item.nome} />
                      <div>
                        <h4>{item.nome}</h4>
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
                <BotaoAcao type="button" onClick={() => setEtapa('entrega')}>
                  Continuar com a entrega
                </BotaoAcao>
              </>
            ) : (
              <EmptyText>
                O carrinho está vazio, adicione pelo menos um produto para continuar com a compra.
              </EmptyText>
            )}
          </>
        )}

        {etapa === 'entrega' && (
          <form onSubmit={formEntrega.handleSubmit}>
            <h3>Entrega</h3>
            <InputGroup>
              <label htmlFor="receiver">Quem irá receber</label>
              <input
                id="receiver"
                type="text"
                className={checkErroEntrega('receiver')}
                {...formEntrega.getFieldProps('receiver')}
              />
            </InputGroup>
            <InputGroup>
              <label htmlFor="address">Endereço</label>
              <input
                id="address"
                type="text"
                className={checkErroEntrega('address')}
                {...formEntrega.getFieldProps('address')}
              />
            </InputGroup>
            <InputGroup>
              <label htmlFor="city">Cidade</label>
              <input
                id="city"
                type="text"
                className={checkErroEntrega('city')}
                {...formEntrega.getFieldProps('city')}
              />
            </InputGroup>
            <Row>
              <InputGroup>
                <label htmlFor="zipCode">CEP</label>
                <input
                  id="zipCode"
                  type="text"
                  className={checkErroEntrega('zipCode')}
                  {...formEntrega.getFieldProps('zipCode')}
                />
              </InputGroup>
              <InputGroup>
                <label htmlFor="number">Número</label>
                <input
                  id="number"
                  type="text"
                  className={checkErroEntrega('number')}
                  {...formEntrega.getFieldProps('number')}
                />
              </InputGroup>
            </Row>
            <InputGroup>
              <label htmlFor="complement">Complemento (opcional)</label>
              <input
                id="complement"
                type="text"
                {...formEntrega.getFieldProps('complement')}
              />
            </InputGroup>
            <BotoesForm>
              <BotaoAcao type="submit">Continuar com o pagamento</BotaoAcao>
              <BotaoAcao type="button" onClick={() => setEtapa('carrinho')}>
                Voltar para o carrinho
              </BotaoAcao>
            </BotoesForm>
          </form>
        )}

        {etapa === 'pagamento' && (
          <form onSubmit={formPagamento.handleSubmit}>
            <h3>Pagamento - Valor a pagar {formataPreco(getPrecoTotal())}</h3>
            <InputGroup>
              <label htmlFor="cardName">Nome no cartão</label>
              <input
                id="cardName"
                type="text"
                className={checkErroPagamento('cardName')}
                {...formPagamento.getFieldProps('cardName')}
              />
            </InputGroup>
            <RowPagamento>
              <InputGroup>
                <label htmlFor="cardNumber">Número do cartão</label>
                <input
                  id="cardNumber"
                  type="text"
                  className={checkErroPagamento('cardNumber')}
                  {...formPagamento.getFieldProps('cardNumber')}
                />
              </InputGroup>
              <InputGroup>
                <label htmlFor="cardCode">CVV</label>
                <input
                  id="cardCode"
                  type="text"
                  className={checkErroPagamento('cardCode')}
                  {...formPagamento.getFieldProps('cardCode')}
                />
              </InputGroup>
            </RowPagamento>
            <Row>
              <InputGroup>
                <label htmlFor="expiresMonth">Mês de vencimento</label>
                <input
                  id="expiresMonth"
                  type="text"
                  className={checkErroPagamento('expiresMonth')}
                  {...formPagamento.getFieldProps('expiresMonth')}
                />
              </InputGroup>
              <InputGroup>
                <label htmlFor="expiresYear">Ano de vencimento</label>
                <input
                  id="expiresYear"
                  type="text"
                  className={checkErroPagamento('expiresYear')}
                  {...formPagamento.getFieldProps('expiresYear')}
                />
              </InputGroup>
            </Row>
            <BotoesForm>
              <BotaoAcao type="submit" disabled={enviando}>
                {enviando ? 'Finalizando pedido...' : 'Finalizar pagamento'}
              </BotaoAcao>
              <BotaoAcao type="button" onClick={() => setEtapa('entrega')}>
                Voltar para a edição de endereço
              </BotaoAcao>
            </BotoesForm>
          </form>
        )}

        {etapa === 'confirmacao' && (
          <div>
            <h3>Pedido realizado - {orderId}</h3>
            <TextoConfirmacao>
              Estamos felizes em informar que seu pedido já está em processo de preparação e, em
              breve, será entregue no endereço fornecido.
              <br />
              <br />
              Gostaríamos de ressaltar que nossos entregadores não estão autorizados a realizar
              cobranças extras.
              <br />
              <br />
              Lembre-se da importância de higienizar as mãos após o recebimento do pedido,
              garantindo assim sua segurança e bem-estar durante a refeição.
              <br />
              <br />
              Esperamos que desfrute de uma deliciosa e agradável experiência gastronômica. Bom
              apetite!
            </TextoConfirmacao>
            <BotaoAcao type="button" onClick={fecharCarrinho}>
              Concluir
            </BotaoAcao>
          </div>
        )}
      </Sidebar>
    </CartContainer>
  )
}

export default Cart
