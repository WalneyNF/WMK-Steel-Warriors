# WMK Steel Warriors

![WMK Steel Warriors](assets/logo.svg)

**Simulador independente de robótica esportiva, combate e animação 3D — v0.6.1 Boxing Fix.**

Crie sua identidade no Circuito Ferronexo: equipes de engenharia disputam duelos esportivos entre máquinas humanoides. O jogador pilota, treina e programa sequências de movimentos. Todos os modelos, personagens e elementos gráficos deste protótipo foram desenhados para este projeto.

**Criado por Walney Moreira Klein — walneyk@hotmail.com**

## Correção 0.6.1

- HUD separado da área 3D, câmera afastada e escala visual reduzida em 12%.
- Punhos reduzidos, base de guarda escalonada, quatro clips revisados.
- Dano arcade novamente baseado em alcance, orientação e esquiva; a colisão experimental do punho não veta mais acertos. Não é simulação física.
- Validação visual pendente.

## Novidades 0.6.0 — Kinetic Boxing

- Quatro clips JSON, interpolação de poses, variantes, punhos ampliados, guarda dinâmica básica e impactos aproximados por punho.
- Impulso amortecido, áudio metálico sintetizado, câmera próxima, controle de velocidade.
- [Animation Lab](experiments/animation-lab.html) esquemático e [manual técnico](manuais/kinetic.html).
- Academia usa o motor atualizado. Validação visual ainda pendente.

## Novidades 0.5.0 — Arcade Academy

- Interface dedicada ao fliperama, sem Motion Deck e sem botões de golpes individuais.
- Arena, treino livre e academia guiada com oito aulas externas e três repetições por técnica.
- Joysticks abaixo da arena; direções-alvo destacadas; instrutor demonstra automaticamente.
- Configurações e biblioteca em painel separado.
- [Manual Arcade Academy](manuais/academy.html).

## Novidades 0.4.0 — Arcade Engine

- 25 posições simultâneas A+B, 14 variantes de golpes e finta.
- A/D recuam/avançam; W/S elevam/agacham. B usa setas sem rótulos de golpes fixos.
- Janela de estabilização de 85 ms, reconhecimento de sequências configurável por preset.
- [Tabela de comandos e treinamento](manuais/arcade-040.html).

## Novidades 0.3.0 — Dual Stick Arcade

- Arena acima, dois joysticks permanentes abaixo, jogador inicialmente à esquerda na câmera lateral.
- WASD e setas representam as posições dos dois controles; toque também funciona.
- Matriz e oito presets externos em [presets/arcade.json](presets/arcade.json).
- Reconhecimento de sequências com janela de tempo, biblioteca de presets nomeados, importação e exportação.
- [Manual Arcade e edição do JSON](manuais/arcade.html).

## Novidades 0.2.0

- AnjoNoite, boxeador exclusivo com armadura escura e detalhes violetas.
- Dois controles touch: movimento contínuo e golpes direcionais ao soltar, guarda e combo.
- Fila de golpes, animações aceleradas, faíscas, reação ao impacto e tremor leve.
- Três temas de arena (mesma geometria base), painéis flutuantes e layout local.
- [Manual das melhorias e controles](manuais/versao-020.html).

## Executar no Windows (recomendado)

1. Baixe o ZIP da branch main e extraia todos os arquivos.
2. Clique duas vezes em `iniciar-servidor.bat`. O script detecta Python 3 (`py -3` ou `python`), inicia um servidor restrito ao computador local e abre o navegador automaticamente.
3. Mantenha a janela do servidor aberta. Para encerrar, pressione Ctrl+C.

A porta padrão é 8080. Caso esteja ocupada, execute `iniciar-servidor.bat 8081` no terminal. Requer Python 3 instalado; o Three.js continua sendo carregado pela internet.

## Executar manualmente

```powershell
git clone https://github.com/WalneyNF/WMK-Steel-Warriors.git
cd WMK-Steel-Warriors
python -m http.server 8080 --bind 127.0.0.1
```

Abra http://localhost:8080. Também funciona com Live Server do VS Code. Requer navegador com WebGL e conexão para carregar Three.js r128 (CDN). Sem instalação npm para jogar.

GitHub Pages: em Settings → Pages → Deploy from a branch → main / (root) → Save. Depois da publicação, o endereço será https://walneynf.github.io/WMK-Steel-Warriors/.

## Protótipo

- Arena industrial 3D, quatro chassis originais com atributos diferentes e robôs articulados procedurais.
- Duelo contra bot de regras, treino livre e seleção de oponentes.
- Golpes, guarda, esquiva, danças, comemorações, energia, aquecimento, dano simplificado e placar.
- Treinador: gravar uma sequência de presets, reproduzir, exportar/importar JSON e salvar no navegador.
- Modo autônomo experimental: executar sequências ensinadas repetidamente em duelo.
- Três câmeras, controle por teclado e botões na interface.
- Não há física rígida articulada, IK, aprendizado de máquina, captura por webcam nem editor de keyframes nesta versão.

## Controles

| Tecla | Ação |
|---|---|
| W/S | Avançar/recuar em relação ao adversário |
| A/D | Circular |
| J/K/L/U/I/O | Jab, direto, gancho, uppercut, chute, combo |
| Espaço | Guarda enquanto pressionada |
| Q/E | Esquivas |
| 1/2/3 | Danças e comemoração |
| C | Alternar câmera |
| P | Pausar |

## Documentação

- [Pesquisa de mercado](manuais/pesquisa.html)
- [Manual do jogador e treinamento](manuais/manual.html)
- [Arquitetura e próximos passos](manuais/arquitetura.html)
- [Roadmap](roadmap.html)

## Testes

Com Node.js 18+ instalado, execute `node --test tests/combat.test.cjs`. Testes de lógica não substituem validação visual WebGL.

## Licença e créditos

MIT — código e arte original do projeto. Three.js é uma dependência externa sob licença MIT ([licença](https://github.com/mrdoob/three.js/blob/r128/LICENSE)). Nomes de trabalho ainda não passaram por busca de anterioridade de marcas. A pesquisa cita jogos externos apenas para análise comparativa, sem reutilizar seus recursos.

**Walney Moreira Klein — walneyk@hotmail.com**
