const produtos = [
  {
    nome: "Sofá Confort Prime",
    categoria: "sofa",
    preco: "2499",
    imagem: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7"
  },
  {
    nome: "Sofá Luxo Soft",
    categoria: "sofa",
    preco: "3199",
    imagem: "https://images.unsplash.com/photo-1616628182506-0c4f9a64b6e1"
  },
  {
    nome: "Mesa de Centro",
    categoria: "mesa",
    preco: "799",
    imagem: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
  },
  {
    nome: "Poltrona Elegance",
    categoria: "poltrona",
    preco: "1299",
    imagem: "https://images.unsplash.com/photo-1598300053653-d0a2b1cb1b07"
  }
];

const catalogo = document.getElementById("catalogo");

function render(produtosFiltrados) {
  catalogo.innerHTML = "";

  produtosFiltrados.forEach(p => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${p.imagem}">
      <div class="content">
        <h3>${p.nome}</h3>
        <p class="price">R$ ${p.preco}</p>
        <button class="buy" onclick="comprar('${p.nome}')">
          Comprar no WhatsApp
        </button>
      </div>
    `;

    catalogo.appendChild(card);
  });
}

function comprar(nome) {
  const numero = "62981283353"; // ALTERA AQUI
  const msg = `Olá, tenho interesse no produto: ${nome}`;
  const url = `https://wa.me/${numero}?text=${encodeURIComponent(msg)}`;
  window.open(url, "_blank");
}

document.getElementById("busca").addEventListener("input", filtrar);
document.getElementById("filtro").addEventListener("change", filtrar);

function filtrar() {
  const texto = document.getElementById("busca").value.toLowerCase();
  const categoria = document.getElementById("filtro").value;

  const filtrados = produtos.filter(p => {
    return (
      p.nome.toLowerCase().includes(texto) &&
      (categoria === "todos" || p.categoria === categoria)
    );
  });

  render(filtrados);
}

function toggleDark() {
  document.body.classList.toggle("dark");
}

render(produtos);