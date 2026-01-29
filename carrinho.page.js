class CarrinhoPage {
  visitarPaginaDoCarrinho() {
    cy.visit('/carrinho')
  }

  verificarProdutoNoCarrinho(nomeProduto) {
    cy.contains(nomeProduto).should('be.visible')
  }

  removerProdutoDoCarrinho(nomeProduto, textoBotao) {
    cy.contains(nomeProduto).parent().contains(textoBotao).click()
  }

  verificarProdutoRemovido(nomeProduto) {
    cy.contains(nomeProduto).should('not.exist')
  }

  verificarContadorDoCarrinho(valorEsperado) {
    cy.get('#contador-carrinho').should('have.text', valorEsperado)
  }
}

export default CarrinhoPage
