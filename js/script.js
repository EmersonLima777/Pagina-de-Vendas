// ===============================
// SCRIPT PÁGINA DE VENDAS
// ===============================

let calculando = false;

const nomesProdutos = {
    trad: "Tradicional",
    mini: "Mini",
    rech_cost: "Recheado de Costela",
    rech_fran: "Recheado de Frango",
    rech_goi: "Recheado de Goiabada",
    rech_req: "Recheado de Requeijão",
    provol: "Biscoito de Provolone",
    "3queijo": "Biscoito 3 Queijos"
};

const PRODUTOS = {
    trad: { nome: "Pão de Queijo Tradicional (1kg)", preco: 31.90 },
    mini: { nome: "Pão de Queijo Mini (1kg)", preco: 31.90 },

    rech_cost: { nome: "Pão de Queijo Recheado de Costela (1kg)", preco: 39.90 },
    rech_fran: { nome: "Pão de Queijo Recheado de Frango (1kg)", preco: 39.90 },
    rech_goi: { nome: "Pão de Queijo Recheado de Goiabada (1kg)", preco: 39.90 },
    rech_req: { nome: "Pão de Queijo Recheado de Requeijão (1kg)", preco: 39.90 },

    provol: { nome: "Biscoito de Provolone (1kg)", preco: 32.90 },
    "3queijo": { nome: "Biscoito 3 Queijos (1kg)", preco: 35.90 }
};

const PROMOCOES = {
    promo_trad_rech: {
        nome: "1 Tradicional + 1 Recheado",
        precoCheio: 64.90,
        precoPromo: 59.90,
        itens: { trad: 1 },
        exigeRecheio: 1
    },

    promo_trad_provol: {
        nome: "Promoção: 1 Tradicional + 1 Provolone",
        precoPromo: 53.90,
        precoCheio: 31.90 + 32.90,
        itens: { trad: 1, provol: 1 },
        exigeRecheio: 0
    },

    promo_4_recheados: {
        nome: "4 Recheados",
        precoCheio: 159.60,
        precoPromo: 139.90,
        itens: {},
        exigeRecheio: 4
    },

    promo_provol_rech: {
        nome: "Promoção: 1 Provolone + 1 Recheado",
        precoPromo: 61.90,
        precoCheio: 32.90 + 39.90,
        itens: { provol: 1 },
        exigeRecheio: 1
    },

    promo_trad_provol_3q: {
        nome: "Promoção: Tradicional + Provolone + 3 Queijos",
        precoPromo: 81.90,
        precoCheio: 31.90 + 32.90 + 35.90,
        itens: { trad: 1, provol: 1, "3queijo": 1 },
        exigeRecheio: 0
    }
};

window.onload = function () {

    // MÁSCARA DE TELEFONE
    document.getElementById("telefone").addEventListener("input", function () {
        let v = this.value.replace(/\D/g, "");
        if (v.length > 11) v = v.slice(0, 11);
        if (v.length >= 2) v = "(" + v.slice(0, 2) + ") " + v.slice(2);
        if (v.length >= 10) v = v.slice(0, 10) + "-" + v.slice(10);
        this.value = v;
    });
}
// ADD ITEM
function addItem() {
    let div = document.createElement("div");
    div.className = "itemRow";

    div.innerHTML = `
        <div class="campo">
            <label>Produto ou promoção</label>
            <select class="prod" onchange="atualizarRecheios(this.closest('.itemRow')); calcular()">
                <option value="">Selecione seus produtos...</option>

                 <optgroup label="🔥 Promoções">
                    <option value="promo_trad_rech">Promoção: 1 Tradicional + 1 Recheado – R$ 59,90</option>
                    <option value="promo_trad_provol">Promoção: 1 Tradicional + 1 Provolone – R$ 53,90</option>
                    <option value="promo_4_recheados">Promoção: 4 Recheados – R$ 139,90</option>
                    <option value="promo_provol_rech">Promoção: 1 Provolone + 1 Recheado – R$ 61,90</option>
                    <option value="promo_trad_provol_3q">Promoção: Tradicional + Provolone + 3 Queijos – R$ 81,90</option>
                </optgroup>
                <optgroup label="🧀 Pacotes avulsos">
                    <option value="trad">Pão de Queijo Tradicional - R$ 31,90</option>
                    <option value="mini">Pão de Queijo Mini - R$ 31,90</option>
                    <option value="rech_cost">Pão de Queijo Recheado de Costela - R$ 39,90</option>
                    <option value="rech_fran">Pão de Queijo Recheado de Frango - R$ 39,90</option>
                    <option value="rech_goi">Pão de Queijo Recheado de Goiabada - R$ 39,90</option>
                    <option value="rech_req">Pão de Queijo Recheado de Requeijão - R$ 39,90</option>
                    <option value="provol">Biscoito de Provolone - R$ 32,90</option>
                    <option value="3queijo">Biscoito 3 Queijos - R$ 35,90</option>
               </optgroup>
            </select>
        </div>

        <div class="campo recheios"></div>

        <div class="linhaQtde">
            <div class="campoQtde">
                <label>Quantidade</label>
                <input 
                    type="number" 
                    class="qtde" 
                    min="1" 
                    inputmode="numeric" 
                    pattern="[0-9]*" 
                    value="1" 
                    onchange="atualizarRecheios(this.closest('.itemRow')); calcular()"
                >
            </div>

            <button 
                class="delBtn" 
                title="Remover item" 
                onclick="this.closest('.itemRow').remove(); calcular();"
            >🗑️</button>
        </div>
    `;

    document.getElementById("listaItens").appendChild(div);
    calcular();
}


function atualizarRecheios(row) {
    const prod = row.querySelector(".prod").value;
    const container = row.querySelector(".recheios");
    container.innerHTML = "";

    if (!PROMOCOES[prod]?.exigeRecheio) return;

    const qtdPromo = PROMOCOES[prod].exigeRecheio;
    const qtde = Number(row.querySelector(".qtde")?.value || 1);

    const totalRecheios = qtdPromo * qtde;

    for (let i = 1; i <= totalRecheios; i++) {
        const wrapper = document.createElement("div");
        wrapper.className = "campo";

        wrapper.innerHTML = `
          <label>Recheio ${i}</label>
          <select class="recheioSelect" onchange="calcular()">
            <option value="">Escolha o recheio</option>
            <option value="costela">Costela</option>
            <option value="frango">Frango</option>
            <option value="goiabada">Goiabada</option>
            <option value="requeijao">Requeijão</option>
          </select>
        `;

        container.appendChild(wrapper);
    }
}



function calcularPrecoCheioPromo(promo, row) {
    let total = 0;

    // itens fixos da promoção
    for (let cod in promo.itens) {
        total += PRODUTOS[cod].preco * promo.itens[cod];
    }

    // recheios escolhidos
    row.querySelectorAll(".recheioSelect").forEach(sel => {
        const mapa = {
            costela: "rech_cost",
            frango: "rech_fran",
            goiabada: "rech_goi",
            requeijao: "rech_req"
        };
        const cod = mapa[sel.value];
        if (cod) total += PRODUTOS[cod].preco;
    });


    return total;
}

// CALCULAR TOTAL + PROMOÇÕES
function calcular() {
    let total = 0;
    let economia = 0;
    let detalhes = [];

    document.querySelectorAll(".itemRow").forEach(r => {
        const p = r.querySelector(".prod").value;
        const q = Number(r.querySelector(".qtde").value || 0);
        if (!p || q <= 0) return;

        if (PROMOCOES[p]) {
            const promo = PROMOCOES[p];

            const precoCheioReal = calcularPrecoCheioPromo(promo, r, q);
            const precoPromoTotal = promo.precoPromo * q;

            total += precoPromoTotal;

            const desc = precoCheioReal - precoPromoTotal;

            if (desc > 0) {
                economia += desc;

                detalhes.push({
                    nome: `${promo.nome} (x${q})`,
                    valor: desc
                });
            }
        } else if (PRODUTOS[p]) {
            total += PRODUTOS[p].preco * q;
        }
    });

    document.getElementById("total").innerText = `R$ ${total.toFixed(2)}`;

    const econ = document.getElementById("economia");
    econ.style.display = economia > 0 ? "inline-block" : "none";
    econ.innerText = `💚 Economizou R$ ${economia.toFixed(2)}`;

    renderizarPromos(detalhes);
}

function mostrarTelaFinal() {
    // Esconde o formulário inteiro
    document.querySelector(".box").style.display = "none";

    // Cria a tela final
    const final = document.createElement("div");
    final.id = "telaFinal";
    final.style.maxWidth = "500px";
    final.style.margin = "40px auto";
    final.style.background = "#fff";
    final.style.padding = "25px";
    final.style.borderRadius = "12px";
    final.style.boxShadow = "0 0 15px rgba(0,0,0,0.1)";
    final.style.textAlign = "center";

    final.innerHTML = `
            <h2>🙏 Obrigado pelo seu pedido!</h2>
            <p>Com carinho,<br><b>Emerson e Paola</b></p>
            <hr>
            <p><i>"O Senhor te abençoe e te guarde; o Senhor faça resplandecer o seu rosto sobre ti."</i></p>
            <p><b>– Números 6:24-25 (ACF)</b></p>

            <button id="novoPedidoBtn" 
                style="margin-top:20px; padding:12px 25px; border:none;
                    background:#2196f3; color:white; border-radius:8px; cursor:pointer;
                    font-size:16px;">
                Fazer novo pedido
            </button>
        `;

    document.body.appendChild(final);

    // Botão novo pedido
    document.getElementById("novoPedidoBtn").onclick = () => {
        final.remove();
        resetFormulario();
        document.querySelector(".box").style.display = "block";
    };
}

function renderizarPromos(detalhes) {
    const lista = document.getElementById("listaPromocoes");

    if (detalhes.length === 0) {
        lista.style.display = "none";
        lista.innerHTML = "";
        return;
    }

    lista.style.display = "block";
    lista.innerHTML = `<h4>🎉 Promoções aplicadas</h4>` +
        detalhes.map(p => `
      <div class="promoLinha">
        <span>✔ ${p.nome}</span>
        <span class="promoValor">- R$ ${p.valor.toFixed(2)}</span>
      </div>
    `).join("");
}

function resetFormulario() {
    document.getElementById("nome").value = "";
    document.getElementById("telefone").value = "";
    document.getElementById("rua").value = "";
    document.getElementById("numero").value = "";
    document.getElementById("bairro").value = "";
    document.getElementById("cidade").value = "";
    document.getElementById("estado").value = "";
    document.getElementById("listaItens").innerHTML = "";
    document.getElementById("total").innerText = "R$ 0,00";
}

function copiarPix() {
    const chave = document.getElementById("pixKey").innerText;
    navigator.clipboard.writeText(chave).then(() => {
        alert("✅ Chave PIX copiada! Abra seu app do banco e cole.");
    });
}

// ENVIAR PEDIDO
async function enviarPedido() {
    document.getElementById("overlayLoader").style.display = "flex"

    // 🔥 força o browser a renderizar o loader
    setTimeout(async () => {

        const nome = document.getElementById("nome").value.trim();
        const telefone = document.getElementById("telefone").value.trim();
        const rua = document.getElementById("rua").value.trim();
        const numero = document.getElementById("numero").value.trim();
        const bairro = document.getElementById("bairro").value.trim();
        const cidade = document.getElementById("cidade").value.trim();
        const estado = document.getElementById("estado").value.trim();
        let erroRecheio = false;


        if (calculando) {
            alert("⏳ Aguarde o cálculo do pedido.");
            document.getElementById("overlayLoader").style.display = "none";
            return;
        }
        if (document.querySelectorAll(".itemRow").length === 0) {
            alert("⚠️ Adicione pelo menos um item ao pedido.");
            document.getElementById("overlayLoader").style.display = "none";
            return;
        }
        if (!nome || !telefone || !rua || !numero || !bairro || !cidade || !estado) {
            alert("⚠️ Preencha todos os campos: nome, telefone e endereço.");
            document.getElementById("overlayLoader").style.display = "none";
            return;
        }
        if (telefone.length < 14) {
            alert("⚠️ Informe um telefone válido com DDD.");
            document.getElementById("overlayLoader").style.display = "none";
            return;
        }
        document.querySelectorAll(".itemRow").forEach(row => {
            const prod = row.querySelector(".prod").value;

            if (PROMOCOES[prod]?.exigeRecheio) {
                const recheios = row.querySelectorAll(".recheioSelect");
                recheios.forEach(r => {
                    if (!r.value) erroRecheio = true;
                });
            }
        });

        if (erroRecheio) {
            alert("⚠️ Por favor, escolha todos os recheios das promoções.");
            document.getElementById("overlayLoader").style.display = "none";
            return;
        }

        let itens = [];
        let listaTexto = "";
        let enderecoCompleto = `${rua}, ${numero} 
        ${bairro} 
        ${cidade} - ${estado}`;

        document.querySelectorAll(".itemRow").forEach(r => {
            const prod = r.querySelector(".prod").value;
            const qtde = Number(r.querySelector(".qtde").value);

            if (PROMOCOES[prod]) {
                const promo = PROMOCOES[prod];

                // itens fixos da promoção
                Object.entries(promo.itens).forEach(([cod, qtd]) => {
                    itens.push({ produto: cod, qtde: qtd * qtde });

                    const nomeProduto = nomesProdutos[cod];
                    listaTexto += `• ${nomeProduto} - ${qtd * qtde} un.\n`;
                });

                // recheios escolhidos
                let contadorRecheios = {};

                r.querySelectorAll(".recheioSelect").forEach(sel => {
                    const mapa = {
                        costela: "rech_cost",
                        frango: "rech_fran",
                        goiabada: "rech_goi",
                        requeijao: "rech_req"
                    };

                    const cod = mapa[sel.value];
                    if (!cod) return;

                    contadorRecheios[cod] = (contadorRecheios[cod] || 0) + 1;
                });

                // agora envia somado
                Object.entries(contadorRecheios).forEach(([cod, qtd]) => {
                    itens.push({ produto: cod, qtde: qtd });

                    listaTexto += `• ${nomesProdutos[cod]} - ${qtd} un.\n`;
                });

            } else {
                itens.push({ produto: prod, qtde });

                const nomeProduto = nomesProdutos[prod] || prod;
                listaTexto += `• ${nomeProduto} - ${qtde} un.\n`;
            }
        });


        let total = document.getElementById("total").innerText;
        const APPS_SCRIPT_URL = "YOUR_APPS_SCRIPT_WEB_APP_URL";
        const WHATSAPP_NUMBER = "5500000000000"; // DDD + numero, sem +
        // ENVIO PARA APPS SCRIPT
        try {
          await fetch(YOUR_APPS_SCRIPT_WEB_APP_URL, {
                method: "POST",
                headers: { "Content-Type": "text/plain;charset=utf-8" },
                body: JSON.stringify({ nome, telefone, rua, numero, bairro, cidade, estado, itens, total })
            });
        } catch(e) {
          alert("Erro ao salvar pedido, tente novamente.");
          return;
        }

        // WHATSAPP ORGANIZADO
        const msg =
            "%F0%9F%93%A6%20Segue%20Meu%20Pedido!%0A%0A%F0%9F%91%A4%20Nome%3A%20" + nome + "%0A%F0%9F%93%B1%20Telefone%3A%20" + telefone + "%0A%F0%9F%8F%A0%20Endere%C3%A7o%3A%20" + enderecoCompleto + "%0A%0A%F0%9F%9B%92%20Itens%3A%0A" + listaTexto + "%0A%0A%F0%9F%92%B0%20Total%3A%20" + total + "%0A%0AObrigado!";

        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
        window.open(url, "_blank");

        document.getElementById("overlayLoader").style.display = "none";
        mostrarTelaFinal();

    }, 200);
}
