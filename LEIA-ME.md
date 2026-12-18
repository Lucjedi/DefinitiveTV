# DefinitiveTV – IPTV para TV Samsung (Tizen)

Este é um player para listas **Xtream Codes** e **M3U**. Ele tem TV ao vivo com prévia e guia de programação (EPG), filmes e séries com capas, favoritos, "continuar assistindo" e navegação pelo controle remoto.

## 1. Testar o layout no PC (sem instalar nada)

1. Descompacte a pasta.
2. Dê dois cliques em `index.html` para abrir no **Google Chrome**.
3. Escolha **Modo demonstração**.
4. Use o teclado como se fosse o controle:

| Teclado | Controle | Função |
|---|---|---|
| Setas | Setas | Navegar |
| Enter | OK | Abrir / assistir |
| Esc ou Backspace | Voltar | Voltar |
| F | Botão amarelo | Favoritar |
| PageUp / PageDown | CH+ / CH− | Trocar canal |
| 0 a 9 | Números | Ir para o canal |
| Espaço | Play/Pause | Pausar filme |

O mouse também funciona: é só clicar.

A tela se ajusta ao tamanho da janela. Para ver exatamente como fica na TV, deixe o Chrome em tela cheia (F11).

### Testar com a sua lista no PC

O Chrome bloqueia o acesso a servidores IPTV a partir de um arquivo local (isso se chama CORS). **Na TV isso não acontece.** Para testar sua lista no PC, abra um Chrome separado, só para testes, com a segurança desligada.

Feche todas as janelas do Chrome e rode no **Executar** (Win+R):

```
chrome.exe --disable-web-security --user-data-dir="C:\chrome-teste"
```

Depois arraste o `index.html` para essa janela. Use essa janela **só para testar o app**, nunca para navegar na internet.

Observações:
- No PC os canais ao vivo tocam em HLS (`.m3u8`). Na TV, o padrão é MPEG-TS (`.ts`), e dá para trocar em Configurações.
- Filmes em `.mkv` podem não tocar no Chrome, mas tocam na TV.

## 2. Deixar sua lista já preenchida (opcional)

Abra `js/config.js` num editor de texto (Bloco de Notas ou VS Code), preencha seus dados e tire as `//` do começo da linha:

```js
var PRESET_PROFILES = [
  { name: 'Minha lista', type: 'xtream', server: 'http://servidor.com:8080', user: 'usuario', pass: 'senha' }
];
```

## 3. Onde mexer no visual

- **Cores, tamanhos e posições:** `css/style.css`. O layout é fixo em 1920×1080.
- **Telas e textos:** `js/app.js`. Cada tela é uma função `Screens.nome`.
- **Comunicação com Xtream e M3U:** `js/api.js`.
- **Player:** `js/player.js`. Usa o AVPlay na TV e o `<video>` no PC.

Depois de alterar, é só apertar F5 no Chrome.

## 4. Instalar na TV

**Uma vez só (preparação)**
1. Instale o **Tizen Studio** (versão com IDE) para Windows. No **Package Manager**:
   - na aba *Main SDK*, marque **Tizen SDK tools**;
   - na aba *Extension SDK*, marque **TV Extensions** e **Samsung Certificate Extension**.
2. **Na TV:** abra **Apps**, digite `12345` no controle, ligue o **Developer mode**, coloque o **IP do seu PC** e **reinicie a TV** (tire da tomada por alguns segundos).
3. **No Tizen Studio → Tools → Device Manager:** clique em *Remote Device Manager*, depois em **+**, informe o IP da TV e conecte.
4. **Tools → Certificate Manager:** clique em **+**. O tipo de certificado depende da TV:
   - **TV até 2022 (Tizen 3 a 6):** escolha **Tizen**, dê o nome `castro`, crie um certificado de autor novo (nome e senha) e mantenha o distribuidor padrão. Não precisa de conta Samsung. É o mesmo tipo de assinatura que o TizenBrew usa nas TVs antigas.
   - **TV 2023 ou mais nova (Tizen 7+):** escolha **Samsung → TV**, dê o nome `castro` e siga os passos abaixo.
   - Crie o certificado de autor (nome e senha) e entre com sua **conta Samsung**, que é gratuita.
   - No certificado de distribuidor, deixe a privilege em **Public**. O **DUID** da TV entra sozinho se ela estiver conectada.
   - **Guarde a pasta dos certificados.** Para atualizar o app depois, é preciso usar o mesmo certificado.

**Cada vez que for instalar ou atualizar**
- Edite as 3 primeiras linhas do `instalar-na-tv.bat` (IP da TV, nome do perfil e pasta do Tizen Studio) e dê dois cliques nele. O script empacota, assina e instala.
- Se preferir instalar por um instalador de `.wgt` que já assina sozinho (como o que você usa para o TizenBrew), use o arquivo `DefinitiveTV.wgt`.

## Teclas na TV

- **TV ao vivo:** OK coloca o canal na prévia, e OK de novo abre em tela cheia. Em tela cheia, ▲▼ ou CH+/CH− trocam o canal, e os números levam direto ao canal.
- **Filmes e séries:** OK pausa, ◀▶ voltam/avançam 10 s, ⏪⏩ voltam/avançam 30 s. O próximo episódio começa sozinho.
- **Botão amarelo:** favoritar (canal, filme ou série).

## Controle parental

O caminho é **Configurações → Controle parental**. Se já houver PIN, ele é pedido para entrar.

- **PIN de 6 dígitos:** criar, alterar ou remover. Na TV o PIN é digitado num teclado numérico na tela, e os números do controle também funcionam.
- **Bloquear com PIN:** categorias e itens que contêm essas palavras continuam aparecendo, mas com cadeado. Já vem com `XXX`, `ADULTO` e `+18`, e só funciona com um PIN criado.
- **Ocultar da lista:** categorias e itens com essas palavras somem do app. Não depende de PIN.
- As palavras valem para o nome da categoria e o nome do canal, filme ou série, sem diferenciar maiúsculas de minúsculas nem acentos.
- Enquanto está bloqueado, o conteúdo protegido também some de "Todos", da busca, de "Adicionados recentemente", dos Favoritos e de "Continuar assistindo".
- Depois do PIN, o conteúdo fica liberado até fechar o app (ou até trocar de fonte ou apertar Home na TV). Também dá para tocar em **Bloquear agora**.
- O modo demonstração tem uma categoria "XXX - Adulto (exemplo)", com nomes fictícios, para testar.

## Canais com várias resoluções

Canais que só mudam no fim do nome (`Combate FHD₁`, `Combate FHD₂`, `Combate HD₁`, `Combate SD₂`, `A&E UHD₁`...) aparecem como **um canal só** ("Combate · 6 opções").

- Ao abrir, começa sempre na primeira resolução encontrada na lista.
- **Na prévia:** aperte ► para ir aos botões de resolução (FHD1, FHD2, HD1...) e OK para trocar. OK na resolução que já está tocando abre em tela cheia.
- **Em tela cheia:** ▲▼ ou CH trocam o canal. ◀ ▶ andam pela barra de baixo (FHD1, FHD2… e o ícone de formato da tela), e OK confirma a escolha.
- Os sufixos ficam em **Configurações → Resoluções → Sufixos…**. Já vêm com UHD, 4K, FHD, FULL HD, HD, SD, HEVC e H265, e você pode adicionar ou remover como no controle parental. Também há um botão **Restaurar padrão**.
- O número depois do sufixo (₁, ₂, 1, 2...) é reconhecido sozinho. Basta cadastrar "FHD" para pegar FHD₁, FHD₂ e assim por diante.
- Favoritar um canal agrupado favorita todas as resoluções dele.
- Para ver as resoluções separadas de novo: **Configurações → Resoluções → Separadas**.

## Filmes e séries dublados / legendados

Títulos iguais em que um tem `[LEG]` no fim (também vale `(LEG)`, `[LEGENDADO]` ou `- LEG`) viram **um card só**, com a etiqueta "DUB · LEG" na capa.

- Na tela de detalhes aparece **Versão: Dublado | Legendado**. Abre no Dublado, e para trocar é só selecionar a outra versão.
- Cada versão guarda o próprio "continuar assistindo".
- Filme que só existe legendado aparece sem o `[LEG]` no nome, com a etiqueta "LEG" na capa e "Versão: Legendado" nos detalhes.
- Títulos repetidos que só existem dublados continuam separados; o agrupamento só acontece quando há uma versão [LEG].
- Para separar de novo: **Configurações → Dublado / Leg. → Separados**.

## Buffer (Configurações → Buffer)

Usa o ajuste de buffer do player da Samsung (AVPlay `setBufferingParam`). São dois valores: quanto o player carrega antes de começar e quanto ele recarrega quando a conexão oscila.

| Opção | Começar | Recarga | Quando usar |
|---|---|---|---|
| Padrão da TV | ~10 s | ~10 s | Configuração de fábrica da Samsung |
| Pequeno | 4 s | 8 s | Internet boa por cabo, para trocar de canal rápido |
| Médio | 6 s | 15 s | Uso geral |
| Grande | 10 s | 25 s | Wi-Fi que oscila, jogos ao vivo |
| Muito grande | 15 s | 40 s | Conexão instável |

- Quanto maior o buffer, menos travadas, mas o canal demora mais para abrir e fica alguns segundos atrás do ao vivo.
- O valor mínimo aceito pela Samsung é 4 s.
- Vale a partir do próximo canal ou filme aberto.
- No PC, o mesmo ajuste é aplicado de forma aproximada no player HLS do navegador.

## Formato da tela (Aspect Ratio)

- **TV ao vivo em tela cheia:** use ◀ ▶ até o **ícone de tela**, no canto direito da barra, e aperte OK. Abre uma janelinha com as opções.
- **Filmes e séries:** aperte ▼ durante o vídeo.
- **Original:** respeita a proporção do vídeo, com faixas pretas se precisar.
- **Tela cheia:** estica o vídeo para ocupar a tela inteira.
- **16:9, 21:9 e 4:3:** força o vídeo nessa proporção. Numa TV 16:9, a opção 16:9 fica igual a "Tela cheia".
- O formato escolhido fica salvo e vale para todos os canais e filmes até você trocar. A prévia pequena da TV ao vivo sempre usa Original.

## Sobre / Doações

O botão **Sobre / Doações** fica na tela inicial, ao lado de Configurações. A tela mostra:
- QR code do site;
- QR codes do Pix (chave lucjedi@gmail.com) e do PayPal, lado a lado.

Os QR codes ficam na pasta `img/`. Para trocar algum, basta gerar uma imagem nova com o mesmo nome.

## Idioma e tema

Em **Configurações**:

- **Idioma**: 15 idiomas (Português, English, Español, Français, Deutsch, Italiano, Русский, 中文, 日本語, 한국어, العربية, हिन्दी, বাংলা, Bahasa Indonesia, Türkçe). Ao escolher, o app recarrega no novo idioma e volta para as Configurações. Na primeira vez ele segue o idioma da TV.
- **Tema**: Escuro ou Claro (muda na hora). O player em tela cheia continua escuro nos dois.

As traduções ficam em `js/i18n.js`. A chave de cada texto é a frase em português usada no código (`tr('Texto')`); se faltar tradução, aparece o português.

## Barra de tempo (filmes e séries)

No player de filmes e séries, **▲** entra na barra de tempo:

- **◀ ▶** movem a bolinha. Segurando, ela acelera (10 s → 30 s → 1 min → 3 min). Soltando e apertando de novo, volta aos 10 s.
- O balão mostra o ponto escolhido e quanto vai pular; o traço branco mostra onde o filme está.
- **OK** pula para o ponto. **▼** ou **Voltar** cancelam sem mexer no filme.

## Velocidade (filmes e séries)

Nos botões flutuantes de filmes e séries, o botão **1x** abre o menu de velocidade: 1x, 1,25x, 1,5x, 1,75x, 2x, 3x, 4x e 5x.

- A velocidade vale para o vídeo atual e continua no próximo episódio; um novo filme ou série começa em 1x. A TV ao vivo fica sempre em 1x.
- Fora de 1x o botão fica destacado e a velocidade aparece embaixo da barra de tempo.
- **TV Samsung (AVPlay):** até 2x o vídeo anda na velocidade exata. Acima disso a TV usa o avanço rápido dela (pula de quadro-chave em quadro-chave), então 3x, 4x e 5x são aproximados, e o som pode ficar mudo fora de 1x conforme o modelo.
- No AVPlay o pulo (◀ ▶, barra de tempo) é ignorado fora de 1x; o app volta a 1x por um instante, pula e devolve a velocidade.

## Áudio e legendas

As faixas de áudio e legenda vêm de dentro do próprio vídeo (MKV, MP4, HLS ou TS), não da API do Xtream. O app pergunta ao player quais existem:

- O botão de **áudio** só aparece se houver mais de uma faixa; o de **legendas**, se houver pelo menos uma.
- **TV ao vivo:** os botões ficam na barra junto com as resoluções e o formato da tela (◀ ▶ para escolher, OK para abrir).
- **Filmes e séries:** **▼** abre os botões flutuantes (áudio, legendas, velocidade, formato); ◀ ▶ escolhem, OK abre o menu, ▲ ou Voltar fecham. **▲** continua sendo a barra de tempo e **OK** pausa.
- O idioma escolhido fica salvo: nos próximos vídeos o app já seleciona o mesmo áudio e a mesma legenda, se existirem.
- Na demonstração, o filme "Exemplo: legendas (Apple)" tem várias legendas e "Exemplo: 4 áudios (Gcore)" tem 4 faixas de áudio (os dois em Lançamentos).

## Configurações → Legendas e áudio

Tela própria (como o Controle parental), com uma mini TV 16:9 mostrando a legenda ao vivo:

- **Tamanho** (60% a 200%), **cor do texto**, **borda** (nenhuma/fina/média/grossa) e **cor da borda**.
- **Fundo** (transparente, 25%, 50%, 75%, 100%) e **cor do fundo**.
- **Posição**: sobe e desce a legenda a partir da parte de baixo da tela.
- **Idioma da legenda** (desligadas, qualquer idioma ou um idioma) e **idioma do áudio** (original do vídeo ou um idioma).
- Padrão: texto branco, borda preta fina, fundo transparente.

Trocar a legenda ou o áudio pelo menu do player também atualiza o idioma preferido. No PC e na TV a legenda é desenhada pelo app, com o mesmo estilo.

## Editar categorias (botão vermelho)

Em TV ao vivo, Filmes e Séries, com o foco numa categoria da coluna da esquerda, **🔴 vermelho** entra no modo de edição (a coluna ganha borda laranja e as categorias ocultas aparecem apagadas e riscadas). No PC: **R** = vermelho, **F** = amarelo.

- **▲▼** escolhem a categoria.
- **OK** pega a categoria (fica laranja com ↕); **▲▼** movem; **OK** solta (**Voltar** cancela o movimento).
- **🟡 Amarelo** oculta ou mostra de novo a categoria.
- **🔴** ou **Voltar** concluem. As ocultas somem da coluna.

Ordem e categorias ocultas ficam salvas por lista e por tipo. Para desfazer tudo: **Configurações → Ordem das categorias → Restaurar ordem original** (também mostra as ocultas).

## Reconexão automática

Um vigia leve dentro do player (confere a cada 2 s) recarrega o vídeo sozinho:

- **Travou:** sem avançar por 12 s (ao vivo) ou 25 s (filmes/séries), ou mais de 20 s para abrir.
- **Deu erro:** tenta de novo até 3 vezes (esperando 2, 4 e 8 s) antes de mostrar a mensagem de erro.
- Filmes e séries voltam de onde pararam. Na tela aparece "Reconectando… (1/3)".
- Dá para desligar em **Configurações → Reconexão automática**.

## Formato por canal (TS ou M3U8)

Só para listas Xtream, e só na TV (no PC é sempre M3U8).

- **Configurações → TV ao vivo:** formato padrão de todos os canais (TS ou M3U8).
- **No player (tela cheia):** o botão **TS/M3U8** na barra de baixo abre um menu com **Padrão**, **TS** e **M3U8**. A escolha vale só para aquele canal e resolução, fica salva, e o canal recarrega na hora. Quando o canal tem formato próprio, o botão fica destacado.
- **Configurações → Formatos por canal → Voltar todos ao padrão:** apaga as escolhas por canal (mostra quantos canais têm formato próprio).

## Backup no pendrive

- **Exportar:** Configurações → Backup → **Exportar**. Marque o que vai junto (listas com senhas, configurações, favoritos, ordem/ocultas, formatos por canal, continuar assistindo, controle parental) e **Gravar no pendrive**. O arquivo `DefinitiveTV-backup.json` vai para a raiz do pendrive.
- **Importar:** na tela inicial (Minhas listas), cartão **Importar backup**, ou em Configurações → Backup → **Importar**. O app acha o arquivo no pendrive, mostra a data e o que tem dentro; marque o que quer e **Importar**. O app reinicia com tudo aplicado.
- As listas do backup são somadas às da TV (a mesma lista é atualizada). Os outros itens marcados substituem os da TV.
- O arquivo tem as senhas das listas em texto, se marcadas: guarde o pendrive com cuidado.
- No PC (para testar): exportar baixa o arquivo; importar abre o seletor de arquivo.
- Precisa das permissões de arquivos (filesystem) no config.xml, já incluídas.

## Controle sem botões coloridos

Nem todo controle tem os botões coloridos. Por isso, segurar o OK também funciona:

- **Segurar OK por 1,5 segundo** em um canal, filme ou série: favorita ou desfavorita (igual ao botão amarelo).
- **Segurar OK por 5 segundos** em uma categoria: entra na edição das categorias (igual ao botão vermelho).
- **Dentro da edição:** segurar OK por 1,5 segundo oculta ou mostra a categoria, e Voltar conclui.

Um aviso aparece enquanto você segura, para saber o que vai acontecer. Soltando antes, o OK funciona normalmente.

O tempo para favoritar (e para ocultar/mostrar na edição) pode ser trocado em **Configurações → Segurar OK para favoritar**: 1 s, 1,5 s (padrão), 2 s, 3 s ou Desligado.

## Tamanho do texto e fonte

Em **Configurações → Tamanho do texto**, escolha Pequeno, Normal, Grande ou Muito grande. Em **Fonte**, escolha Padrão, Inter, Nunito ou Atkinson (feita para máxima legibilidade, boa para ver de longe). Vale para o app inteiro, menos a legenda, que tem tamanho próprio em Legendas e áudio. Nos idiomas com outro alfabeto (chinês, japonês, árabe…), a fonte do aparelho continua sendo usada.

As fontes ficam na pasta `fonts` (licença SIL Open Font License). Se mudar algum tamanho de letra no `css/style.css`, rode `python tools/gen-textsize.py` para refazer o `css/textsize.css`.

## Faixa verde embaixo do vídeo

Alguns filmes de IPTV têm um defeito no próprio arquivo que aparece como uma linha verde embaixo da imagem no Android e no PC (na TV Samsung o player já esconde). Em **Configurações → Cortar borda de baixo**, escolha 0,5%, 0,7% (resolve a maioria), 1% ou 1,5%. A imagem não é ampliada: só uma tira fina embaixo fica escondida.

## App para Android (TV Box, Android TV, celular)

O mesmo app também roda no Android 8 ou mais novo. O arquivo `DefinitiveTV.apk` fica nas Releases do GitHub.

- O player é o ExoPlayer, nativo do Android: toca TS, M3U8, MKV, várias faixas de áudio e legendas.
- O controle do Android TV funciona igual ao da Samsung: setas, OK, Voltar, botões coloridos, play/pause e CH+/CH−.
- No celular dá para usar com toque, com a tela deitada e em tela cheia:
  - toque na tela mostra ou esconde os controles do player; os botões de áudio, legenda e formato são tocáveis;
  - nos filmes: botões −10 s, pausar e +10 s, e a barra de tempo pode ser tocada ou arrastada;
  - na TV ao vivo: deslize para cima ou para baixo para trocar de canal;
  - as listas rolam com o dedo, e as dicas do rodapé viram botões (amarelo = favorito);
  - segure o dedo numa categoria (ou toque em "Editar categorias") para mover ou ocultar.
- O backup é gravado na pasta **Documentos** do aparelho (`DefinitiveTV-backup.json`). Para importar, coloque o arquivo nessa pasta, ou use "Escolher arquivo…".
- Formato TS/M3U8 por canal e reconexão automática funcionam como na TV.
- **Configurações → Ao digitar:** escolha se, quando o teclado do aparelho aparece, a tela diminui para caber acima dele (padrão) ou continua cheia, com o teclado por cima.
