  Scenario: Remover um produto do carrinho
    Given que o usuário está na página do carrinho
    And o carrinho possui o produto "Mouse Gamer"
    When ele clica em "Remover" no produto "Mouse Gamer"
    Then o produto "Mouse Gamer" não deve mais estar visível no carrinho
    And o contador de itens do carrinho deve mostrar "0"
