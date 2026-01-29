import { Given, When, Then, And } from '@badeball/cypress-cucumber-preprocessor'
import CarrinhoPage from '../../support/pages/carrinho.page'

const carrinho = new CarrinhoPage()

Given('que o usuário está na página do carrinho', () => {
  carrinho.visitarPaginaDoCarrinho()
})

Given('o carrinho possui o produto {string}', (produto) => {
  carrinho.verificarProdutoNoCarrinho(produto)
})

When('ele clica em {string} no produto {string}', (botao, produto) => {
  carrinho.removerProdutoDoCarrinho(produto, botao)
})

Then('o produto {string} não deve mais estar visível no carrinho', (produto) => {
  carrinho.verificarProdutoRemovido(produto)
})

Then('o contador de itens do carrinho deve mostrar {string}', (quantidade) => {
  carrinho.verificarContadorDoCarrinho(quantidade)
})
