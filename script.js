const conteudo = document.getElementById("conteudo");

/* HOME */

function mostrarHome() {
  conteudo.innerHTML = `
    <section class="home">
      <div class="overlay">
        <h2>Menu degustação</h2>

        <p class="descricao">
          Olá, Isis! Seja bem-vinda à Casa Verde.
          Um restaurante de culinária vegetariana
          onde cada prato é pensado para ser vivido com calma.
        </p>

        <p class="descricao">
          Nosso menu degustação foi criado para conduzir você
          por uma sequência de sabores, sensações e descobertas.
        </p>

        <p class="descricao">
          Para uma experiência completa,
          recomendamos seguir a ordem do menu.
        </p>

        <nav class="menu">
          <button onclick="mostrarEntrada()">Entrada</button>
          <button onclick="mostrarPrincipal()">Prato principal</button>
          <button onclick="mostrarSobremesa()">Sobremesa</button>
        </nav>
      </div>
    </section>
  `;
}

/* ENTRADA */

function mostrarEntrada() {
  conteudo.innerHTML = `
    <section>
      <h2>Entrada</h2>

      <img class="prato-img"
        src="https://images.unsplash.com/photo-1546069901-eacef0df6022"
        alt="Entrada vegetariana">

      <p class="descricao">
        A entrada representa o início de algo leve.
        Um primeiro contato, sem pressa,
        onde a intenção é apenas sentir.
      </p>

      <p class="descricao">
        É como aquelas conversas que começam simples
        e, sem perceber, fazem a gente querer ficar mais um pouco.
      </p>

      <p class="descricao">
        Para continuar,
        volte ao menu principal
        e escolha o <strong>Prato principal</strong>.
      </p>

      <nav class="menu">
        <button onclick="mostrarHome()">Voltar ao menu principal</button>
      </nav>
    </section>
  `;
}

/* PRATO PRINCIPAL */

function mostrarPrincipal() {
  conteudo.innerHTML = `
    <section>
      <h2>Prato principal</h2>

      <img class="prato-img"
        src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd"
        alt="Prato principal vegetariano">

      <p class="descricao">
        O prato principal é quando a experiência ganha profundidade.
        Não é mais só curiosidade,
        é escolha.
      </p>

      <p class="descricao">
        Representa momentos compartilhados,
        risadas espontâneas
        e aquela sensação boa de estar exatamente onde se quer estar.
      </p>

      <p class="descricao">
        Agora, volte ao menu principal
        e selecione a <strong>Sobremesa</strong>
        para descobrir o que vem a seguir.
      </p>

      <nav class="menu">
        <button onclick="mostrarHome()">Voltar ao menu principal</button>
      </nav>
    </section>
  `;
}

/* SOBREMESA */

function mostrarSobremesa() {
  conteudo.innerHTML = `
    <section>
      <h2>Sobremesa</h2>

      <img class="prato-img"
        src="https://images.unsplash.com/photo-1499636136210-6f4ee915583e"
        alt="Sobremesa vegetariana">

      <p class="descricao">
        A sobremesa é o momento da decisão.
        Quando a gente percebe
        que a experiência foi boa o suficiente
        para querer mais.
      </p>

      <p class="descricao">
        Algumas coisas não precisam acabar aqui.
      </p>

      <p class="descricao"><strong>
        Você gostaria de continuar essa experiência?
      </strong></p>

      <nav class="menu">
        <button onclick="continuarExperiencia()">Sim</button>
        <button class="secundario" onclick="naoContinuar()">Não</button>
        <button onclick="mostrarHome()">Voltar ao menu principal</button>
      </nav>
    </section>
  `;
}

/* PEDIDO */

function continuarExperiencia() {
  conteudo.innerHTML = `
    <section>
      <h2>Pedido especial da casa</h2>

      <img class="prato-img"
        src="https://images.unsplash.com/photo-1528715471579-d1bcf0ba5e83"
        alt="Experiência especial">

      <p class="descricao">
        Esta experiência não termina no cardápio.
        Ela continua na vida real,
        com o Luciano,
        todos os dias criando novos pratos,
        novas histórias
        e novas formas de te fazer feliz.
      </p>

      <p class="descricao"><strong>
        Quer namorar comigo?
      </strong></p>

      <nav class="menu">
        <button onclick="aceitouNamoro()">Sim</button>
        <button class="secundario" onclick="recusouNamoro()">Não</button>
      </nav>
    </section>
  `;
}

/* FINAIS */

function aceitouNamoro() {
  conteudo.innerHTML = `
    <section>
      <h2>Então é um sim 💚</h2>

      <p class="descricao">
        A partir daqui,
        a experiência continua fora do menu,
        um dia de cada vez,
        com carinho,
        cuidado
        e vontade de fazer dar certo.
      </p>

      <nav class="menu">
        <button onclick="mostrarHome()">Voltar ao início</button>
      </nav>
    </section>
  `;
}

function recusouNamoro() {
  conteudo.innerHTML = `
    <section>
      <h2>Tudo bem</h2>

      <p class="descricao">
        Aqui não existe pressão.
        O que importa é o respeito
        e a leveza da experiência vivida.
      </p>

      <nav class="menu">
        <button onclick="mostrarHome()">Voltar ao menu principal</button>
      </nav>
    </section>
  `;
}

function naoContinuar() {
  mostrarHome();
}

mostrarHome();
