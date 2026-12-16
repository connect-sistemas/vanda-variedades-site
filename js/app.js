/* Vanda Variedades — catálogo + pedido (compartilhado pelas páginas do site) */
const WHATS = '5585992471904';
const PRODUTOS = [
  {id:'macacao-azul', nome:'Macacão Alfaiataria Azul', desc:'Alcinha com transpasse e botões dourados. Caimento elegante, do trabalho ao evento.', preco:99.99, de:189.90, nota:'', img:'img/macacao-azul.jpg', cat:'Alfaiataria'},
  {id:'macacao-verde', nome:'Macacão Alfaiataria Verde', desc:'Pantalona com babado nos ombros e bolsos. Conforto com cara de festa.', preco:99.99, de:189.90, nota:'', img:'img/macacao-verde.jpg', cat:'Alfaiataria'},
  {id:'calca-alfaiataria', nome:'Calça Alfaiataria', desc:'A calça de alfaiataria da oferta — o par perfeito dos croppeds da loja.', preco:99.99, de:189.90, nota:'', img:'', cat:'Alfaiataria'},
  {id:'vestido-marrom', nome:'Vestido Tubinho Marrom', desc:'Modelagem que valoriza as curvas, sem mangas. Linha plus size.', preco:null, de:null, nota:'', img:'img/vestido-marrom.jpg', cat:'Vestidos'},
  {id:'vestido-aqua', nome:'Vestido Transpassado Verde-Água', desc:'Decote em V e saia transpassada com detalhe de botão. Leve e fresquinho.', preco:null, de:null, nota:'', img:'img/vestido-aqua.jpg', cat:'Vestidos'},
  {id:'conjunto-amarelo', nome:'Conjunto Alfaiataria Amarelo', desc:'Cropped com laços nos ombros + short de cintura alta com botões.', preco:null, de:null, nota:'', img:'img/conjunto-amarelo.jpg', cat:'Conjuntos'},
  {id:'conjunto-jeans', nome:'Conjunto Jeans — Colete + Short', desc:'Colete transpassado com botões dourados + short jeans. Linha plus size.', preco:null, de:null, nota:'', img:'img/conjunto-jeans.jpg', cat:'Conjuntos'},
  {id:'cropped-amanda', nome:'Semi Cropped Amanda', desc:'O queridinho da loja — combine com a calça de alfaiataria.', preco:35.00, de:null, nota:'ou 3 por R$ 100,00', img:'', cat:'Croppeds'},
  {id:'cropped-manu', nome:'Cropped Manu', desc:'Cropped pra montar o look completo com as peças da loja.', preco:46.90, de:null, nota:'', img:'', cat:'Croppeds'},
  {id:'body-chloe', nome:'Body Chloé Poá', desc:'Body branco de poá com decote quadrado. Pra montar o look ou usar como lingerie.', preco:null, de:null, nota:'', img:'img/body-chloe.jpg', cat:'Bodies e Lingerie'},
  {id:'fitness', nome:'Moda Fitness', desc:'A linha fitness da loja: peças a partir de R$ 25,00. Chame no WhatsApp pra ver os modelos.', preco:null, de:null, nota:'a partir de R$ 25,00', img:'', cat:'Fitness'}
];
const dinheiro = v => v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});

/* ---------- pedido (salvo no navegador, vale em todas as páginas) ---------- */
let carrinho = {};
try { carrinho = JSON.parse(localStorage.getItem('vandaPedido') || '{}'); } catch(e){ carrinho = {}; }
function salvarPedido(){ try { localStorage.setItem('vandaPedido', JSON.stringify(carrinho)); } catch(e){} }

let filtroAtual = 'Todos';

/* ---------- blocos de preço / foto ---------- */
function blocoPreco(p){
  if(p.preco){
    const de = p.de ? `<span class="de">${dinheiro(p.de)}</span>` : '';
    const nota = p.nota ? `<span class="nota">${p.nota}</span>` : '';
    return `<div><span class="selo">Oferta</span><div class="preco">${de}${dinheiro(p.preco)}${nota}</div></div>`;
  }
  if(p.nota){
    return `<div><span class="selo rose">Na loja</span><div class="preco consulta">${p.nota} — confirme no WhatsApp</div></div>`;
  }
  return `<div class="preco consulta">Preço sob consulta no WhatsApp</div>`;
}
function blocoFoto(p){
  if(p.img) return `<img class="foto" src="${p.img}" alt="${p.nome}" loading="lazy">`;
  return `<div class="sem-foto"><span class="script">Vanda</span><small>${p.cat.toUpperCase()}</small></div>`;
}
function cartaoProduto(p){
  return `<article class="produto">
    ${blocoFoto(p)}
    <div class="info">
      <h3>${p.nome}</h3>
      <p class="desc">${p.desc}</p>
      ${blocoPreco(p)}
      <button class="btn-add" onclick="adicionar('${p.id}')">Adicionar ao pedido</button>
    </div>
  </article>`;
}

/* ---------- catálogo (página catalogo.html) ---------- */
function montarFiltros(){
  const el = document.getElementById('filtros');
  if(!el) return;
  const cats = ['Todos', ...new Set(PRODUTOS.map(p=>p.cat))];
  el.innerHTML = cats.map(c =>
    `<button class="filtro ${c===filtroAtual?'ativo':''}" onclick="filtrar('${c}')">${c}</button>`).join('');
}
function filtrar(c){ filtroAtual = c; montarFiltros(); montarGrade(); }
function montarGrade(){
  const el = document.getElementById('grade');
  if(!el) return;
  const lista = PRODUTOS.filter(p => filtroAtual==='Todos' || p.cat===filtroAtual);
  el.innerHTML = lista.map(cartaoProduto).join('');
}

/* ---------- destaques (página index.html) ---------- */
function montarDestaques(){
  const el = document.getElementById('destaques');
  if(!el) return;
  el.innerHTML = PRODUTOS.filter(p => p.preco).map(cartaoProduto).join('');
}

/* ---------- carrinho ---------- */
function adicionar(id){
  if(!carrinho[id]) carrinho[id] = 0;
  carrinho[id]++;
  salvarPedido();
  atualizarCarrinho();
  const toast = document.getElementById('toast');
  if(toast){ toast.classList.add('visivel'); setTimeout(()=>toast.classList.remove('visivel'), 1600); }
}
function mudarQtd(id, delta){
  carrinho[id] += delta;
  if(carrinho[id] <= 0) delete carrinho[id];
  salvarPedido();
  atualizarCarrinho();
}
function removerItem(id){ delete carrinho[id]; salvarPedido(); atualizarCarrinho(); }

function atualizarCarrinho(){
  const ids = Object.keys(carrinho);
  const totalQtd = ids.reduce((s,id)=>s+carrinho[id],0);
  const qtdTopo = document.getElementById('qtdTopo');
  if(qtdTopo) qtdTopo.textContent = totalQtd;

  const box = document.getElementById('itens');
  if(!box) return;
  if(!ids.length){
    box.innerHTML = '<div class="vazio">Seu pedido está vazio.<br>Escolha suas peças no catálogo 🤎</div>';
  } else {
    box.innerHTML = ids.map(id => {
      const p = PRODUTOS.find(x=>x.id===id);
      const foto = p.img
        ? `<img src="${p.img}" alt="${p.nome}">`
        : `<div class="sem-foto-mini">V</div>`;
      return `<div class="item">
        ${foto}
        <div class="det">
          <b>${p.nome}</b>
          <small>${p.preco ? dinheiro(p.preco)+' un.' : 'preço sob consulta'}</small>
          <div class="acoes-item">
            <button class="qbtn" onclick="mudarQtd('${id}',-1)">−</button>
            <strong>${carrinho[id]}</strong>
            <button class="qbtn" onclick="mudarQtd('${id}',1)">+</button>
            <button class="remover" onclick="removerItem('${id}')">remover</button>
          </div>
        </div>
      </div>`;
    }).join('');
  }

  let total = 0, temConsulta = false;
  ids.forEach(id => {
    const p = PRODUTOS.find(x=>x.id===id);
    if(p.preco) total += p.preco * carrinho[id]; else temConsulta = true;
  });
  const totalEl = document.getElementById('totalValor');
  if(totalEl) totalEl.textContent = dinheiro(total);
  const avisoEl = document.getElementById('avisoConsulta');
  if(avisoEl) avisoEl.textContent = temConsulta
    ? '⚠️ Seu pedido tem itens com preço sob consulta — a loja confirma os valores com você no WhatsApp.'
    : '';
  const btn = document.getElementById('btnFinalizar');
  if(btn) btn.disabled = !ids.length;
}

function abrirCarrinho(){
  document.getElementById('carrinho').classList.add('aberto');
  document.getElementById('fundoModal').classList.add('aberto');
}
function fecharCarrinho(){
  document.getElementById('carrinho').classList.remove('aberto');
  document.getElementById('fundoModal').classList.remove('aberto');
}

function finalizarPedido(){
  const ids = Object.keys(carrinho);
  if(!ids.length) return;
  const nome = document.getElementById('nomeCliente').value.trim();
  const obs  = document.getElementById('obsPedido').value.trim();
  let linhas = ['Olá, Vanda Variedades! 🤎 Quero fazer um pedido pelo site:', ''];
  let total = 0;
  ids.forEach((id, i) => {
    const p = PRODUTOS.find(x=>x.id===id);
    if(p.preco){
      total += p.preco * carrinho[id];
      linhas.push(`${i+1}) ${p.nome} — Qtd. ${carrinho[id]} — ${dinheiro(p.preco*carrinho[id])}`);
    } else {
      linhas.push(`${i+1}) ${p.nome} — Qtd. ${carrinho[id]} — (preço a consultar)`);
    }
  });
  linhas.push('');
  if(total > 0) linhas.push(`Total dos itens com preço: ${dinheiro(total)}`);
  if(nome) linhas.push(`Nome: ${nome}`);
  if(obs)  linhas.push(`Observações (tamanho, cor...): ${obs}`);
  linhas.push('', 'Aguardo a confirmação. Obrigada!');
  window.open(`https://wa.me/${WHATS}?text=${encodeURIComponent(linhas.join('\n'))}`, '_blank');
}

/* ---------- contato (página contato.html) ---------- */
function enviarContato(){
  const nome = document.getElementById('ctNome').value.trim();
  const msg  = document.getElementById('ctMsg').value.trim();
  let texto = 'Olá, Vanda Variedades! 🤎 Vim pelo site.';
  if(nome) texto += `\nMeu nome é ${nome}.`;
  if(msg)  texto += `\n${msg}`;
  window.open(`https://wa.me/${WHATS}?text=${encodeURIComponent(texto)}`, '_blank');
}

montarFiltros();
montarGrade();
montarDestaques();
atualizarCarrinho();
