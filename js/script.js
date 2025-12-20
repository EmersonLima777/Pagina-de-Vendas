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
            <select class="prod" onchange="calcular()">
                <option value="">Selecione seus produtos...</option>

                <option value="trad">Pão de Queijo Coquetel - R$ 31,90</option>
                <option value="mini">Pão de Queijo Coquetel Mini - R$ 31,90</option>
                <option value="rech_cost">Pão de Queijo Recheado de Costela - R$ 39,90</option>
                <option value="rech_fran">Pão de Queijo Recheado de Frango - R$ 39,90</option>
                <option value="rech_goi">Pão de Queijo Recheado de Goiabada - R$ 39,90</option>
                <option value="rech_req">Pão de Queijo Recheado de Requeijão - R$ 39,90</option>

                <option value="provol">Biscoito de Provolone - R$ 32,90</option>
                <option value="3queijo">Biscoito 3 Queijos - R$ 35,90</option>
            </select>
            <div class="linhaQtde">
                <input type="number" class="qtde" min="1" inputmode="numeric" pattern="[0-9]*" onchange="calcular()" placeholder="Quantidade">
                <button class="removeBtn" title="Remover item" onclick="this.closest('.itemRow').remove(); calcular();">🗑️</button>
            </div>`;

    document.getElementById("listaItens").appendChild(div);
    calcular();
}

// CALCULAR TOTAL + PROMOÇÕES
function calcular() {

    const PRODUTOS = {
        "": { nome: "", preco: 0 },
        trad: { nome: "Tradicional", preco: 31.90 },
        mini: { nome: "Mini", preco: 31.90 },
        rech_cost: { nome: "Recheado de Costela", preco: 39.90 },
        rech_fran: { nome: "Recheado de Frango", preco: 39.90 },
        rech_goi: { nome: "Recheado de Goiabada", preco: 39.90 },
        rech_req: { nome: "Recheado de Requeijão", preco: 39.90 },
        provol: { nome: "Biscoito de Provolone", preco: 32.90 },
        "3queijo": { nome: "Biscoito 3 Queijos", preco: 35.90 }
    };

    calculando = true;

    let total = 0;
    let economia = 0;
    let promoAplicada = false;

    let detalhesPromos = [];

    let trad = 0, provol = 0, recheados = 0;

    document.querySelectorAll(".itemRow").forEach(r => {
        const p = r.querySelector(".prod").value;
        const q = Number(r.querySelector(".qtde").value || 0);
        if (!p) return;

        total += PRODUTOS[p].preco * q;

        if (p === "trad" || p === "mini") trad += q;
        if (p === "provol") provol += q;
        if (p.startsWith("rech_")) recheados += q;
    });

    // 1 TRAD + 1 PROVOLONE + 1 3 QUEIJOS
    while (trad > 0 && provol > 0 && document.querySelectorAll(".prod[value='3queijo']").length > 0) {
        economia += 18.80;
        detalhesPromos.push({
            nome: "1 Tradicional + 1 Provolone + 1 Biscoito 3 Queijos",
            valor: 18.80
        });

        trad--;
        provol--;
        // reduz 1 unidade de 3 queijos
        document.querySelectorAll(".itemRow").forEach(r => {
            if (r.querySelector(".prod").value === "3queijo") {
                let q = Number(r.querySelector(".qtde").value);
                if (q > 0) {
                    r.querySelector(".qtde").value = q - 1;
                    return;
                }
            }
        });

        promoAplicada = true;
    }

    // 1 TRAD + 1 RECHEADO
    while (trad > 0 && recheados > 0) {
        economia += 11.90;
        detalhesPromos.push({
            nome: "1 Tradicional + 1 Recheado",
            valor: 11.90
        });
        trad--; recheados--; promoAplicada = true;
    }

    // 1 TRAD + 1 PROVOLONE
    while (trad > 0 && provol > 0) {
        economia += 10.90;
        detalhesPromos.push({
            nome: "1 Tradicional + 1 Provolone",
            valor: 10.90
        });
        trad--; provol--; promoAplicada = true;
    }

    // 4 RECHEADOS
    while (recheados >= 4) {
        const desc = (39.90 * 4 - 139.90);
        economia += desc;
        detalhesPromos.push({
            nome: "4 Recheados",
            valor: desc
        });
        recheados -= 4;
        promoAplicada = true;
    }

    // 1 PROVOLONE + 1 RECHEADO
    while (provol > 0 && recheados > 0) {
        economia += 10.90;
        detalhesPromos.push({
            nome: "1 Provolone + 1 Recheado",
            valor: 10.90
        });
        provol--; recheados--; promoAplicada = true;
    }

    total -= economia;

    document.getElementById("total").innerText = `R$ ${total.toFixed(2)}`;
    document.getElementById("promoAtiva").style.display = promoAplicada ? "block" : "none";

    // ECONOMIA TOTAL
    const econ = document.getElementById("economia");
    econ.style.display = economia > 0 ? "inline-block" : "none";
    econ.innerText = `💚 Economizou R$ ${economia.toFixed(2)}`;

    // LISTA DE PROMOÇÕES
    const lista = document.getElementById("listaPromocoes");
    if (detalhesPromos.length > 0) {
        lista.style.display = "block";
        lista.innerHTML = `<h4>Descontos aplicados</h4>` +
            detalhesPromos.map(p => `
        <div class="promoLinha">
          <span>✔ ${p.nome}</span>
          <span class="promoValor">- R$ ${p.valor.toFixed(2)}</span>
        </div>
      `).join("");
    } else {
        lista.style.display = "none";
        lista.innerHTML = "";
    }

    calculando = false;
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

        let itens = [];
        let listaTexto = "";
        let enderecoCompleto = `${rua}, ${numero} 
        ${bairro} 
        ${cidade} - ${estado}`;

        document.querySelectorAll(".itemRow").forEach(r => {
            let prod = r.querySelector(".prod").value;
            let qtde = r.querySelector(".qtde").value;

            itens.push({ produto: prod, qtde });

            const nomeProduto = nomesProdutos[prod] || prod;
            listaTexto += `• ${nomeProduto} - ${qtde} un.\n`;
        });

        let total = document.getElementById("total").innerText;

        // ENVIO PARA APPS SCRIPT
        fetch("https://script.google.com/macros/s/AKfycbzKME9QBU6zCLcQWhwUCBs5s7oaa6MqAbFHPePYAJPgQ9_iVLmhW4Tj0GsPqpWdMhCp/exec", {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({ nome, telefone, rua, numero, bairro, cidade, estado, itens, total })
        });

        // WHATSAPP ORGANIZADO
        const msg =
            "%F0%9F%93%A6%20*Segue%20Meu%20Pedido!*%0A%0A%F0%9F%91%A4%20*Nome%3A*%20" + nome + "%0A%F0%9F%93%B1%20*Telefone%3A*%20" + telefone + "%0A%F0%9F%8F%A0%20*Endere%C3%A7o%3A*%20" + enderecoCompleto + "%0A%0A%F0%9F%9B%92%20*Itens%3A*%0A" + listaTexto + "%0A%0A%F0%9F%92%B0%20*Total%3A*%20" + total + "%0A%0AObrigado!";

        const url = `https://wa.me/5531998169728?text=${encodeURIComponent(msg)}`;
        window.open(url, "_blank");

        document.getElementById("overlayLoader").style.display = "none";
        mostrarTelaFinal();

    }, 200);
}