const CARACTERES = "ABCDEFGHIJKLMNOPQRSTUVWXYZ .!?".split(""); // Exatamente 30 caracteres
const COLUNAS = 5;
const LINHAS = 6;
const MAX_RODADAS = 4;

let tamanhoPalavra: number = 0;
let rodadaAtual: number = 1;
let indiceLetraAtual: number = 0;
let candidatosPalavra: string[][] = [];
let listaAtual: string[] = [...CARACTERES];

// Exportando funções para o escopo global para acesso pelo HTML
(window as any).startGame = iniciarJogo;
(window as any).selectColumn = selecionarColuna;
(window as any).restartGame = reiniciarJogo;

/**
 * Inicia o jogo com o tamanho de palavra selecionado
 * @param tamanho 3 ou 4 letras
 */
function iniciarJogo(tamanho: number) {
    tamanhoPalavra = tamanho;
    rodadaAtual = 1;
    indiceLetraAtual = 0;
    // Cada posição da palavra começa com todos os caracteres como possíveis candidatos
    candidatosPalavra = Array.from({ length: tamanhoPalavra }, () => [...CARACTERES]);
    listaAtual = [...CARACTERES];

    document.getElementById('start-screen')?.classList.add('hidden');
    document.getElementById('game-screen')?.classList.remove('hidden');
    atualizarUI();
}

/**
 * Processa a seleção de uma coluna pelo usuário
 * @param coluna Indice da coluna (1-5)
 */
function selecionarColuna(coluna: number) {
    const matriz = criarMatriz(listaAtual);
    const caracteresColunaSelecionada = obterCaracteresColuna(matriz, coluna - 1);

    // Filtra os candidatos para a posição da letra atual
    candidatosPalavra[indiceLetraAtual] = candidatosPalavra[indiceLetraAtual].filter(char => 
        caracteresColunaSelecionada.includes(char)
    );

    // Lógica: avança para a próxima letra da palavra
    indiceLetraAtual++;
    
    // Se processamos todas as letras da palavra na rodada atual
    if (indiceLetraAtual >= tamanhoPalavra) {
        indiceLetraAtual = 0;
        rodadaAtual++;
        
        // Após cada rodada completa, reorganizamos a lista de caracteres (embaralhamento)
        listaAtual = embaralharLista(matriz);

        // Se atingirmos o limite de rodadas, mostramos o resultado
        if (rodadaAtual > MAX_RODADAS) {
            mostrarResultado();
            return;
        }
    }

    atualizarUI();
}

/**
 * Atualiza os elementos visuais da interface durante o jogo
 */
function atualizarUI() {
    // Atualiza a Barra de Progresso
    const totalPassos = MAX_RODADAS * tamanhoPalavra;
    const passoAtual = ((rodadaAtual - 1) * tamanhoPalavra) + indiceLetraAtual;
    const percentualProgresso = (passoAtual / totalPassos) * 100;
    const elementoProgresso = document.getElementById('progress');
    if (elementoProgresso) elementoProgresso.style.width = `${percentualProgresso}%`;

    // Atualiza o Título da Rodada
    const tituloRodada = document.getElementById('round-title');
    if (tituloRodada) tituloRodada.innerText = `Rodada ${rodadaAtual} de ${MAX_RODADAS}`;

    // Atualiza a Instrução da Letra
    const elementoIndiceLetra = document.getElementById('current-letter-index');
    if (elementoIndiceLetra) {
        const ordinais = ["1ª", "2ª", "3ª", "4ª"];
        elementoIndiceLetra.innerText = ordinais[indiceLetraAtual] || `${indiceLetraAtual + 1}ª`;
    }

    // Renderiza a Matriz no contêiner principal
    const conteinerMatriz = document.getElementById('matrix-container');
    if (conteinerMatriz) {
        conteinerMatriz.innerHTML = '';
        const matriz = criarMatriz(listaAtual);
        renderizarMatrizNoElemento(matriz, conteinerMatriz);
    }
}

/**
 * Exibe a tela final com a palavra descoberta e a matriz diagonal (estilo imagem)
 */
function mostrarResultado() {
    document.getElementById('game-screen')?.classList.add('hidden');
    document.getElementById('result-screen')?.classList.remove('hidden');

    const palavraResultado = candidatosPalavra.map(c => c[0] || "?").join("");
    const elementoPalavraFinal = document.getElementById('final-word');
    if (elementoPalavraFinal) elementoPalavraFinal.innerText = palavraResultado;

    // Gera a matriz diagonal NxN (onde N é o tamanho da palavra)
    const conteinerMatrizResultado = document.getElementById('result-matrix-container');
    if (conteinerMatrizResultado) {
        conteinerMatrizResultado.innerHTML = '';
        // Ajusta o grid CSS para o tamanho da palavra
        conteinerMatrizResultado.style.gridTemplateColumns = `repeat(${tamanhoPalavra}, 1fr)`;
        
        for (let r = 0; r < tamanhoPalavra; r++) {
            for (let c = 0; c < tamanhoPalavra; c++) {
                const item = document.createElement('div');
                item.className = 'diagonal-item';
                
                if (r === c) {
                    // Letra da diagonal
                    item.innerText = palavraResultado[r] || "";
                    item.classList.add('selected');
                } else {
                    // Letra aleatória para preencher
                    const charAleatorio = CARACTERES[Math.floor(Math.random() * 26)]; // Apenas letras A-Z
                    item.innerText = charAleatorio || "";
                }
                conteinerMatrizResultado.appendChild(item);
            }
        }
    }
}

/**
 * Reinicia o estado do jogo para a tela inicial
 */
function reiniciarJogo() {
    document.getElementById('result-screen')?.classList.add('hidden');
    document.getElementById('start-screen')?.classList.remove('hidden');
}

// Funções Auxiliares de Lógica

/**
 * Cria uma matriz 2D a partir de uma lista linear
 */
function criarMatriz(listaPlana: string[]): string[][] {
    const matriz: string[][] = [];
    for (let r = 0; r < LINHAS; r++) {
        matriz.push(listaPlana.slice(r * COLUNAS, (r + 1) * COLUNAS));
    }
    return matriz;
}

/**
 * Retorna todos os caracteres de uma coluna específica da matriz
 */
function obterCaracteresColuna(matriz: string[][], indiceColuna: number): string[] {
    return matriz.map(linha => linha[indiceColuna] || "");
}

/**
 * Reorganiza os caracteres coletando-os coluna por coluna
 */
function embaralharLista(matriz: string[][]): string[] {
    let novaLista: string[] = [];
    for (let c = 0; c < COLUNAS; c++) {
        novaLista = novaLista.concat(obterCaracteresColuna(matriz, c));
    }
    return novaLista;
}

/**
 * Helper para renderizar a matriz dentro de um elemento DOM
 */
function renderizarMatrizNoElemento(matriz: string[][], elemento: HTMLElement) {
    matriz.forEach(linha => {
        linha.forEach(char => {
            const item = document.createElement('div');
            item.className = 'matrix-item';
            item.innerText = char === ' ' ? '␣' : (char || ' ');
            elemento.appendChild(item);
        });
    });
}
