import { RestauranteType } from '../models/Restaurante'

const apiImg = 'https://' + 'ebac-fake-api.vercel.app/efood/'

export const listaRestaurantes: RestauranteType[] = [
  {
    id: 1,
    titulo: 'Hioki Sushi',
    destacado: true,
    tipo: 'Japonesa',
    avaliacao: 4.9,
    descricao:
      'Peça já o melhor da culinária japonesa no conforto da sua casa! Sushis frescos, sashimis deliciosos e pratos quentes irresistíveis. Entrega rápida, embalagens cuidadosas e qualidade garantida.',
    capa: apiImg + 'restaurant_1/capa.png',
    cardapio: [
      {
        id: 101,
        nome: 'Combinado Especial 24 Peças',
        descricao:
          'Seleção especial do chef com sushis variados, sashimis de salmão fresco e uramakis crocantes.',
        foto: apiImg + 'restaurant_1/produto_1.png',
        porcao: 'Serve 2 pessoas',
        preco: 89.9
      },
      {
        id: 102,
        nome: 'Temaki Salmão Completo',
        descricao:
          'Cone de alga crocante recheado com salmão fresco em cubos, cream cheese e cebolinha.',
        foto: apiImg + 'restaurant_1/produto_2.png',
        porcao: '1 unidade',
        preco: 34.9
      },
      {
        id: 103,
        nome: 'Hot Roll Crocante',
        descricao:
          '8 unidades de sushi empanado e frito com recheio de salmão, cream cheese e molho tarê.',
        foto: apiImg + 'restaurant_1/produto_3.png',
        porcao: '8 unidades',
        preco: 29.9
      }
    ]
  },
  {
    id: 2,
    titulo: 'La Dolce Vita Trattoria',
    destacado: false,
    tipo: 'Italiana',
    avaliacao: 4.6,
    descricao:
      'A La Dolce Vita Trattoria leva a autêntica cozinha italiana até você! Desfrute de massas caseiras, pizzas deliciosas e risotos incríveis, tudo preparado com ingredientes frescos e selecionados.',
    capa: apiImg + 'restaurant_2/capa.png',
    cardapio: [
      {
        id: 201,
        nome: 'Pizza Marguerita',
        descricao:
          'A clássica Marguerita: molho de tomate suculento, mussarela derretida, manjericão fresco e um toque de azeite. Sabor e simplicidade!',
        foto: apiImg + 'restaurant_2/produto_1.png',
        porcao: 'Serve 2 a 3 pessoas',
        preco: 60.9
      },
      {
        id: 202,
        nome: 'Spaghetti Carbonara',
        descricao:
          'Massa artesanal ao dente envolvida em molho cremoso de gemas, queijo pecorino, pimenta-do-reino e guanciale crocante.',
        foto: apiImg + 'restaurant_2/produto_2.png',
        porcao: 'Serve 1 pessoa',
        preco: 54.0
      },
      {
        id: 203,
        nome: 'Lasanha à Bolonhesa',
        descricao:
          'Camadas de massa fresca intercaladas com ragu de carne cozido lentamente, molho bechamel e muito parmesão gratinado.',
        foto: apiImg + 'restaurant_2/produto_3.png',
        porcao: 'Serve 2 pessoas',
        preco: 68.5
      }
    ]
  }
]

