const projetos = [
    ["Amanda Zanao Ferreira","https://editor.p5js.org/amanda.zanao.ferreira/full/zcEZ0Krrf"],
    ["Beatriz Vieira Antunes","https://editor.p5js.org/beatriz.vieira.antunes/full/BE3JdX5kN"],
    ["Gustavo Emanuel Cardoso","https://editor.p5js.org/gustavo.emanuel.cardoso/full/LZRF-LUq5"],
    ["Hagatavieira","https://editor.p5js.org/hagatavieira-glitch/full/joZ45E4LA"],
    ["Janamoro1","https://editor.p5js.org/janamoro1/full/er4a6m8cY"],
    ["Julia Cardosinha","https://editor.p5js.org/juliacardosinha/full/yK0e_Ct66"],
    ["Leonardo Correia Anjos","https://editor.p5js.org/leonardo.correia.anjos/full/Sf_MC4Goc"],
    ["Manuella Lima Fagundes","https://editor.p5js.org/manuella.lima.fagundes/full/fnCjVa1ol"],
    ["M. Marques","https://editor.p5js.org/m.marques19/full/haynA37Ae"],
    ["Maria Wernisky","https://editor.p5js.org/maria.wernisky/full/pMi0fh-X4"],
    ["Maryane Pimentel Batista","https://editor.p5js.org/maryane.pimentel.batista/full/yyqM2-sn3"],
    ["Pablo Anjos","https://editor.p5js.org/pablo.anjos/full/2VUqjDOQ_"],
    ["Tharik Bastos","https://editor.p5js.org/tharik.bastos/full/kFZyf6Gxc"],
    ["Qwertzuiop_03","https://editor.p5js.org/qwertzuiop_03/full/_SEpKu_Db"],
    ["Aline Bastos Lima","https://editor.p5js.org/aline.bastos.lima/full/TMB4qN29D"],
    ["Claudino Andre","https://editor.p5js.org/claudino.andre/full/JAlcLusr5"],
    ["Arthur Ivanski","https://editor.p5js.org/arthur.ivanski/full/eaxy7vFaN"],
    ["Davi Divensi","https://editor.p5js.org/davi.divensi/full/e7AHjVrkQ"],
    ["Gui","https://editor.p5js.org/Gu1__St4/full/-mWrGcPl-"],
    ["Jefferson Holz Souza","https://editor.p5js.org/jefferson.holz.souza/full/BJBEvLRxq"],
    ["Projetos","https://editor.p5js.org/PROJETOS/full/D6LVkxcAu"],
    ["Kauane Gabriela","https://editor.p5js.org/Kauane.Gabriela.2009/full/L8ZOenX-k"],
    ["Kauany Colaco","https://editor.p5js.org/kauanycolaco/full/GbnAkPPtR"],
    ["Mavyy","https://editor.p5js.org/mavyy.97/full/JpcWCbnHT"],
    ["Gustavo Emanuel Cardoso","https://editor.p5js.org/gustavo.emanuel.cardoso/full/FQOBz8a8S"],
    ["Vitor Moro João","https://editor.p5js.org/vitor.moro.joao/full/NEZXAMOci"],
    ["Manuella Lima Fagundes","https://editor.p5js.org/manuella.lima.fagundes/full/hlmXZlfjY"],
    ["Startmarii","https://editor.p5js.org/startmarii/full/WaiD75G65"],
    ["Tharik Bastos","https://editor.p5js.org/tharik.bastos/full/2qSsa9Lag"],
    ["Gui","https://editor.p5js.org/Gu1__St4/full/rBIZz20Oq"],
    ["Isabella","https://editor.p5js.org/isabella1703/full/G16nRt-7C"]
    ];
    
    const imagens = [
    "arte01.jpeg",
    "arte02.jpg",
    "arte03.jpg",
    "arte04.jpg",
    "arte05.jpg"
    ];
    
    const galeria = document.getElementById("galeria");
    
    projetos.forEach((p, i) => {
      const card = document.createElement("div");
      card.className = "card";
    
      const img = imagens[i % imagens.length];
    
      card.innerHTML = `
        <div class="preview" style="background-image:url('${img}')"
             onclick="abrirProjeto('${p[1]}')">
          <div class="overlay">Entrar</div>
        </div>
        <p>${p[0]}</p>
      `;
    
      galeria.appendChild(card);
    });
    
    function abrirProjeto(link) {
      document.getElementById("modal").style.display = "flex";
      document.getElementById("frameProjeto").src = link;
    }
    
    function fecharProjeto() {
      document.getElementById("modal").style.display = "none";
      document.getElementById("frameProjeto").src = "";
    }