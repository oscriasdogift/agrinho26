/* ==========================
   BARRA DE PROGRESSO
========================== */

window.addEventListener("scroll", () => {

    const scrollTop =
        document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progresso =
        (scrollTop / scrollHeight) * 100;

    document.getElementById("progresso").style.width =
        progresso + "%";

});

/* ==========================
   ANIMAÇÃO AO APARECER
========================== */

const elementos =
document.querySelectorAll(
".card, .material-card, .integrante, .estatistica"
);

const observador =
new IntersectionObserver((entradas) => {

    entradas.forEach((entrada) => {

        if (entrada.isIntersecting) {

            entrada.target.style.opacity = "1";
            entrada.target.style.transform =
            "translateY(0)";

        }

    });

}, {
    threshold: 0.15
});

elementos.forEach((elemento) => {

    elemento.style.opacity = "0";
    elemento.style.transform =
    "translateY(40px)";

    elemento.style.transition =
    "all .8s ease";

    observador.observe(elemento);

});

/* ==========================
   CONTADORES ANIMADOS
========================== */

const numeros =
document.querySelectorAll(".estatistica h3");

function animarContador(elemento){

    const texto =
    elemento.innerText;

    const valor =
    parseInt(texto);

    if(isNaN(valor)) return;

    let contador = 0;

    const incremento =
    Math.ceil(valor / 50);

    const intervalo =
    setInterval(() => {

        contador += incremento;

        if(contador >= valor){

            elemento.innerText = texto;

            clearInterval(intervalo);

        }else{

            elemento.innerText = contador;

        }

    }, 30);

}

const observerNumeros =
new IntersectionObserver((entradas) => {

    entradas.forEach((entrada) => {

        if(entrada.isIntersecting){

            animarContador(
                entrada.target
            );

            observerNumeros.unobserve(
                entrada.target
            );

        }

    });

}, {
    threshold:0.5
});

numeros.forEach(numero => {

    observerNumeros.observe(numero);

});

/* ==========================
   MENU ATIVO
========================== */

const secoes =
document.querySelectorAll("section");

const links =
document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let atual = "";

    secoes.forEach(secao => {

        const topo =
        secao.offsetTop - 200;

        const altura =
        secao.clientHeight;

        if(scrollY >= topo){

            atual =
            secao.getAttribute("id");
        }

    });

    links.forEach(link => {

        link.classList.remove("ativo");

        if(
            link.getAttribute("href")
            === "#" + atual
        ){

            link.classList.add("ativo");

        }

    });

});

/* ==========================
   EFEITO GALERIA
========================== */

const imagens =
document.querySelectorAll(".galeria img");

imagens.forEach(img => {

    img.addEventListener("click", () => {

        const overlay =
        document.createElement("div");

        overlay.style.position =
        "fixed";

        overlay.style.top = "0";
        overlay.style.left = "0";

        overlay.style.width = "100%";
        overlay.style.height = "100%";

        overlay.style.background =
        "rgba(0,0,0,.9)";

        overlay.style.display =
        "flex";

        overlay.style.justifyContent =
        "center";

        overlay.style.alignItems =
        "center";

        overlay.style.cursor =
        "pointer";

        overlay.style.zIndex =
        "99999";

        const imagem =
        document.createElement("img");

        imagem.src = img.src;

        imagem.style.maxWidth =
        "90%";

        imagem.style.maxHeight =
        "90%";

        imagem.style.borderRadius =
        "20px";

        imagem.style.boxShadow =
        "0 0 30px rgba(255,255,255,.3)";

        overlay.appendChild(imagem);

        document.body.appendChild(
            overlay
        );

        overlay.addEventListener(
        "click", () => {

            overlay.remove();

        });

    });

});

/* ==========================
   EFEITO NOS CARDS
========================== */

const cards =
document.querySelectorAll(
".material-card, .integrante"
);

cards.forEach(card => {

    card.addEventListener(
    "mousemove",
    (e) => {

        const rect =
        card.getBoundingClientRect();

        const x =
        e.clientX - rect.left;

        const y =
        e.clientY - rect.top;

        const rotateY =
        ((x / rect.width) - 0.5) * 10;

        const rotateX =
        ((y / rect.height) - 0.5) * -10;

        card.style.transform =
        `perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-5px)`;

    });

    card.addEventListener(
    "mouseleave",
    () => {

        card.style.transform =
        "perspective(1000px) rotateX(0) rotateY(0)";

    });

});