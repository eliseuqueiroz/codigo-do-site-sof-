const numero = "5562981823353";

function formatCurrency(value) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
}

function saveCarrinho() {
  localStorage.setItem('carrinho', JSON.stringify(carrinho));
}

function loadCarrinho() {
  const data = localStorage.getItem('carrinho');
  if (data) {
    try {
      carrinho = JSON.parse(data) || [];
    } catch (e) {
      carrinho = [];
    }
  }
  document.getElementById('contador').innerText = carrinho.length;
}

let carrinho = [];
let produtoAtual = null;

const produtos = [
  {
    nome: "Sofá Confort Prime",
    preco: 2499,
    categoria: "sofa",
    imagens: [
      "https://images.unsplash.com/photo-1582582429416-7d1f2a3bca6b?w=800"
    ]
  },
  {
    nome: "Mesa de Centro",
    preco: 799,
    categoria: "mesa",
    imagens: [
      "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=800"
    ]
  },
  {
    nome: "Poltrona Elegance",
    preco: 1299,
    categoria: "poltrona",
    imagens: [
      "https://images.unsplash.com/photo-1585559604883-4c6b1b2c6f0f?w=800"
    ]
  }
];
function carregarProdutos(lista = produtos) {
  const container = document.getElementById("produtos");
  container.innerHTML = "";

  lista.forEach(produto => {
    container.innerHTML += `
      <div class="card" onclick='abrirModal(${JSON.stringify(produto)})'>
        <img src="${produto.imagens[0]}" onerror="this.onerror=null; this.src='https://via.placeholder.com/300x200';">
        <div class="card-content">
          <h3>${produto.nome}</h3>
          <p>${formatCurrency(produto.preco)}</p>
          <div class="card-actions">
            <button class="btn btn-small" onclick="event.stopPropagation(); abrirModal(${JSON.stringify(produto)});">Visualizar</button>
            <button class="btn btn-add btn-small" onclick="event.stopPropagation(); adicionarCarrinho(${JSON.stringify(produto)}, this);">Adicionar</button>
          </div>
        </div>
      </div>
    `;
  });
}


function abrirModal(produto) {
  produtoAtual = produto;

  const modal = document.getElementById("modal");
  modal.classList.add("open");

  const imgPrincipal = document.getElementById("modal-img");
  const miniaturas = document.getElementById("miniaturas");

  imgPrincipal.src = produto.imagens[0];
  imgPrincipal.onerror = function() { this.onerror = null; this.src = 'https://via.placeholder.com/600x400'; };
  miniaturas.innerHTML = "";

  produto.imagens.forEach(img => {
    miniaturas.innerHTML += `
      <img src="${img}" class="thumb" onerror="this.onerror=null; this.src='https://via.placeholder.com/150x100';" onclick="trocarImagem('${img}')">
    `;
  });

  document.getElementById("modal-nome").innerText = produto.nome;
  document.getElementById("modal-preco").innerText = formatCurrency(produto.preco);

  const whatsappLink = `https://wa.me/${numero}?text=${encodeURIComponent(`Olá! Tenho interesse no ${produto.nome} por ${formatCurrency(produto.preco)}.`)}`;

  document.getElementById("modal-detalhes").innerHTML = `
    <p>Entrega em até 7 dias úteis | Garantia de 30 dias</p>
    <button class="btn btn-whatsapp" onclick="event.stopPropagation(); window.open('${whatsappLink}', '_blank')">Comprar no WhatsApp</button>
    <button class="btn btn-add" onclick="event.stopPropagation(); adicionarCarrinho(null, this)">Adicionar ao carrinho</button>
  `;
}

function trocarImagem(img) {
  document.getElementById("modal-img").src = img;
}

function fecharModal() {
  document.getElementById("modal").classList.remove("open");
}

function filtrarProdutos() {
  const busca = document.getElementById("busca").value.toLowerCase();
  const categoria = document.getElementById("categoria").value;

  const filtrados = produtos.filter(p =>
    (categoria === "todos" || p.categoria === categoria) &&
    p.nome.toLowerCase().includes(busca)
  );

  carregarProdutos(filtrados);
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.innerText = message;
  toast.classList.add("show");
  clearTimeout(toast.timeoutId);
  toast.timeoutId = setTimeout(() => toast.classList.remove("show"), 2400);
}

function adicionarCarrinho(produto = produtoAtual, button = null) {
  if (!produto) return;
  produtoAtual = produto;
  carrinho.push(produto);
  saveCarrinho();
  document.getElementById("contador").innerText = carrinho.length;
  showToast(`"${produto.nome}" adicionado ao carrinho`);

  if (button) {
    const originalText = button.innerText;
    button.innerText = "Adicionado!";
    button.classList.add("btn-added");
    setTimeout(() => {
      button.innerText = originalText;
      button.classList.remove("btn-added");
    }, 1200);
  }

  fecharModal();
}

function abrirCarrinho() {
  document.getElementById("carrinhoModal").classList.add("open");

  const lista = document.getElementById("listaCarrinho");
  lista.innerHTML = "";

  carrinho.forEach(item => {
    lista.innerHTML += `<p>${item.nome} - ${formatCurrency(item.preco)}</p>`;
  });
}

function fecharCarrinho() {
  document.getElementById("carrinhoModal").classList.remove("open");
}

function finalizarCompra() {
  let mensagem = "Olá, quero comprar:\n";

  carrinho.forEach(item => {
    mensagem += `- ${item.nome} (R$ ${item.preco})\n`;
  });

  window.open(`https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`);
}

loadCarrinho();
carregarProdutos();