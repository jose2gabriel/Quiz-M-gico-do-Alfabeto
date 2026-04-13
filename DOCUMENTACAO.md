# Documentação do Quiz Mágico do Alfabeto

Este projeto é um sistema de adivinhação de palavras baseado em lógica de matrizes e álgebra linear simplificada. O sistema consegue descobrir uma palavra de 3 ou 4 letras pensada pelo usuário após 4 rodadas de interação.

## 🚀 Como Funciona (A Lógica)

O segredo do sistema está na forma como os caracteres são organizados e reorganizados a cada rodada.

1.  **A Matriz**: Utilizamos um alfabeto de 30 caracteres (A-Z, espaço, `.`, `!`, `?`) organizados em uma matriz de **6 linhas e 5 colunas**.
2.  **Filtragem**: Em cada rodada, o usuário indica em qual coluna cada letra da sua palavra se encontra. Isso reduz o número de candidatos possíveis para aquela posição da letra.
3.  **Embaralhamento Estratégico**: Após cada rodada, a lista de caracteres é "embaralhada" coletando os itens **coluna por coluna**. 
    *   Isso garante que caracteres que estavam na mesma coluna na rodada anterior sejam distribuídos em linhas diferentes na rodada seguinte.
4.  **Convergência**: Como temos 5 colunas, a cada rodada o espaço de busca é dividido por 5. Após 4 rodadas, temos 5^4 = 625 combinações possíveis, o que é muito superior aos 30 caracteres iniciais, garantindo que apenas **uma** letra reste como candidata para cada posição.

## 🛠️ Tecnologias Utilizadas

*   **HTML5/CSS3**: Estrutura e estilização moderna e responsiva.
*   **TypeScript**: Lógica de programação tipada para maior segurança e clareza.
*   **Node.js/Serve**: Para servir os arquivos estáticos localmente.

## 📂 Estrutura de Arquivos

*   `index.html`: Contém a interface do usuário (telas de início, jogo e a nova tela de resultado estilo "Mente Lida").
*   `style.css`: Estilização visual, agora com um tema claro e moderno, incluindo o destaque das letras na diagonal.
*   `main.ts`: O "cérebro" do projeto, contendo o algoritmo de adivinhação e a lógica de geração da matriz diagonal final.
*   `main.js`: O arquivo compilado final que o navegador executa.
*   `package.json`: Configurações de scripts e dependências.

## 🎨 Interface de Resultado (Mente Lida)

Inspirado em sistemas clássicos de leitura de mente, a tela final:
1.  Exibe uma mensagem de sucesso ("Mente Lida com Sucesso!").
2.  Apresenta uma matriz quadrada (3x3 ou 4x4) onde as letras da sua palavra aparecem destacadas em **verde** na **diagonal principal**.
3.  Preenche o restante da matriz com caracteres aleatórios para criar o efeito visual de "extração" da informação.


## �🔨 Como Compilar e Rodar

Se você fizer alterações no arquivo `main.ts`, precisará compilá-lo:

1.  **Compilar**:
    ```bash
    npm run build
    ```
2.  **Rodar**:
    ```bash
    npm start
    ```

---
Desenvolvido como um exemplo de lógica matemática aplicada à programação.
