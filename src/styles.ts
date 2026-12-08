import styled, { createGlobalStyle } from 'styled-components'

export const cores = {
  salmao: '#E66767',
  bege: '#FFEBD9',
  fundoClaro: '#FFF8F2',
  branco: '#FFFFFF'
}

export const GlobalCss = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Roboto', sans-serif;
    list-style: none;
    text-decoration: none;
  }

  body {
    background-color: ${cores.fundoClaro};
    color: ${cores.salmao};
  }
`

export const Container = styled.div`
  max-width: 1024px;
  width: 100%;
  margin: 0 auto;
  padding: 0 16px;
`
