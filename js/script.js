//SCRIPT PAG VENDAS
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
    // ===============================
    // SCRIPT PÁGINA DE VENDAS
    // ===============================
    let calculando = false;

    // MÁSCARA TELEFONE
    window.onload = () => {
        document.getElementById("telefone").addEventListener("input", function () {
            let v = this.value.replace(/\D/g, "").slice(0, 11);
            if (v.length >= 2) v = "(" + v.slice(0, 2) + ") " + v.slice(2);
            if (v.length >= 10) v = v.slice(0, 10) + "-" + v.slice(10);
            this.value = v;
        });
    };

    // ===============================
    // ADD ITEM
    // ===============================
    function addItem() {
        const div = document.createElement("div");
        div.className = "itemRow";

        div.innerHTML = `
    <select class="prod">
      <option value="trad">Tradicional - 31,90</option>
      <option value="mini">Mini - 31,90</option>
      <option value="rech_cost">Recheado Costela - 39,90</option>
      <option value="rech_fran">Recheado Frango - 39,90</option>
      <option value="rech_goi">Recheado Goiabada - 39,90</option>
      <option value="rech_req">Recheado Requeijão - 39,90</option>
      <option value="provol">Provolone - 32,90</option>
      <option value="3queijo">3 Queijos - 35,90</option>
    </select>

    <input class="qtde" type="number" min="1" value="1">

    <button class="removeBtn" title="Remover item" onclick="this.parentElement.remove(); calcular();">🗑️</button>
  `;

        document.getElementById("listaItens").appendChild(div);
        calcular();
    }

    // ===============================
    // CALCULAR TOTAL + PROMOÇÕES
    // ===============================
    function calcular() {
        calculando = true;

        const preços = {
            trad: 31.90,
            mini: 31.90,
            rech_cost: 39.90,
            rech_fran: 39.90,
            rech_goi: 39.90,
            rech_req: 39.90,
            provol: 32.90,
            "3queijo": 35.90
        };

        let total = 0;
        let economia = 0;
        let promoAplicada = false;

        let trad = 0, provol = 0, recheados = 0;

        document.querySelectorAll(".itemRow").forEach(r => {
            const p = r.querySelector(".prod").value;
            const q = Number(r.querySelector(".qtde").value);

            total += preços[p] * q;

            if (p === "trad" || p === "mini") trad += q;
            if (p === "provol") provol += q;
            if (p.startsWith("rech_")) recheados += q;
        });

        // ===== PROMOÇÕES =====

        while (trad > 0 && recheados > 0) {
            economia += 11.90;
            trad--; recheados--;
            promoAplicada = true;
        }

        while (trad > 0 && provol > 0) {
            economia += 10.90;
            trad--; provol--;
            promoAplicada = true;
        }

        while (recheados >= 4) {
            economia += (39.90 * 4 - 139.90);
            recheados -= 4;
            promoAplicada = true;
        }

        while (provol > 0 && recheados > 0) {
            economia += 10.90;
            provol--; recheados--;
            promoAplicada = true;
        }

        total -= economia;

        // UI
        document.getElementById("total").innerText = `R$ ${total.toFixed(2)}`;

        const econEl = document.getElementById("economia");
        if (economia > 0) {
            econEl.style.display = "inline-block";
            econEl.innerText = `💚 Economizou R$ ${economia.toFixed(2)}`;
        } else {
            econEl.style.display = "none";
        }

        document.getElementById("promoAtiva").style.display =
            promoAplicada ? "block" : "none";

        calculando = false;
    }

    // ===============================
    // ENVIAR PEDIDO
    // ===============================
    async function enviarPedido() {
        if (calculando) return alert("⏳ Aguarde o cálculo.");

        const nome = document.getElementById("nome").value.trim();
        const telefone = document.getElementById("telefone").value.trim();
        const endereco = document.getElementById("endereco").value.trim();
        const itensDOM = document.querySelectorAll(".itemRow");

        if (!nome || !telefone || !endereco)
            return alert("⚠️ Preencha todos os campos.");

        if (telefone.length < 14)
            return alert("⚠️ Telefone inválido.");

        if (itensDOM.length === 0)
            return alert("⚠️ Adicione itens ao pedido.");

        document.getElementById("loader").style.display = "block";

        let itens = [];
        let textoItens = "";

        itensDOM.forEach(r => {
            const prod = r.querySelector(".prod").value;
            const qtde = r.querySelector(".qtde").value;
            itens.push({ produto: prod, qtde });
            textoItens += `• ${prod} — ${qtde} un\n`;
        });

        const total = document.getElementById("total").innerText;

        await fetch("https://script.google.com/macros/s/AKfycbzKME9QBU6zCLcQWhwUCBs5s7oaa6MqAbFHPePYAJPgQ9_iVLmhW4Tj0GsPqpWdMhCp/exec", {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({ nome, telefone, endereco, itens, total })
        });

        const msg = encodeURIComponent(
            `📦 *Novo Pedido*
👤 ${nome}
📱 ${telefone}
🏠 ${endereco}

🛒 Itens:
${textoItens}

💰 Total: ${total}`
        );

        window.open(`https://wa.me/5531987616316?text=${msg}`, "_blank");

        document.getElementById("loader").style.display = "none";
        mostrarTelaFinal();
    }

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
    <select class="prod">
      <option value="trad">Tradicional - 29,90</option>
      <option value="mini">Mini - 29,90</option>
      <option value="rech_cost">Recheado Costela - 39,90</option>
      <option value="rech_fran">Recheado Frango - 39,90</option>
      <option value="rech_goi">Recheado Goiabada - 39,90</option>
      <option value="rech_req">Recheado Requeijão - 39,90</option>
      <option value="provol">Provolone - 31,90</option>
      <option value="3queijo">3 Queijos - 34,90</option>
    </select>

    <input class="qtde" type="number" min="1" value="1">

    <button class="removeBtn" onclick="this.parentElement.remove(); calcular();">X</button>
  `;

    document.getElementById("listaItens").appendChild(div);
    calcular();
}

// CALCULAR TOTAL + PROMOÇÕES
function calcular() {
    // PREÇOS
    calculando = true;

    let promoAplicada = false;
    let produtos = {
        "trad": 31.90,
        "mini": 31.90,
        "rech_cost": 39.90,
        "rech_fran": 39.90,
        "rech_goi": 39.90,
        "rech_req": 39.90,
        "provol": 32.90,
        "3queijo": 35.90
    };

    let itens = document.querySelectorAll(".itemRow");
    let total = 0;

    let trad = 0;
    let provol = 0;
    let recheados = 0;

    itens.forEach(r => {
        const p = r.querySelector(".prod").value;
        const q = Number(r.querySelector(".qtde").value);

        if (p === "trad" || p === "mini") trad += q;
        if (p === "provol") provol += q;
        if (p.startsWith("rech_")) recheados += q;

        total += produtos[p] * q;
    });

    // PROMOÇÕES
    // 1 TRAD + 1 RECHE = 59,9
    while (trad > 0 && recheados > 0) {
        total -= 11.90;
        trad--;
        recheados--;
        promoAplicada = true;
    }

    // 1 TRAD + 1 PROV = 53,9
    while (trad > 0 && provol > 0) {
        total -= 10.90;
        trad--;
        provol--;
        promoAplicada = true;
    }

    // 4 RECHEADOS = 139,9
    while (recheados >= 4) {
        total -= (39.90 * 4 - 139.90);
        recheados -= 4;
        promoAplicada = true;
    }

    // 1 PROV + 1 RECHE = 61,9
    while (provol > 0 && recheados > 0) {
        total -= 10.90;
        provol--;
        recheados--;
        promoAplicada = true;
    }
    document.getElementById("promoAtiva").style.display = promoAplicada ? "block" : "none";
    document.getElementById("total").innerText = "R$ " + total.toFixed(2);

    const econ = document.getElementById("economia");

    if (economia > 0) {
        econ.style.display = "inline-block";
        econ.innerText = `Você economizou R$ ${economia.toFixed(2)}`;
    } else {
        econ.style.display = "none";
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
    document.getElementById("endereco").value = "";
    document.getElementById("listaItens").innerHTML = "";
    document.getElementById("total").innerText = "R$ 0,00";
}


setInterval(calcular, 400);

// ENVIAR PEDIDO
async function enviarPedido() {
    document.getElementById("loader").style.display = "block";
    const nome = document.getElementById("nome").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
    const endereco = document.getElementById("endereco").value.trim();

    if (calculando) {
        alert("⏳ Aguarde o cálculo do pedido.");
        return;
    }
    if (document.querySelectorAll(".itemRow").length === 0) {
        alert("⚠️ Adicione pelo menos um item ao pedido.");
        return;
    }
    if (!nome || !telefone || !endereco) {
        alert("⚠️ Preencha todos os campos obrigatórios.");
        return;
    }
    if (telefone.length < 14) {
        alert("⚠️ Informe um telefone válido com DDD.");
        return;
    }


    let itens = [];
    let listaTexto = "";

    document.querySelectorAll(".itemRow").forEach(r => {
        let prod = r.querySelector(".prod").value;
        let qtde = r.querySelector(".qtde").value;

        itens.push({ produto: prod, qtde });

        const nomeProduto = nomesProdutos[prod] || prod;
        listaTexto += `• ${nomeProduto} — ${qtde} un.\n`;
    });

    let total = document.getElementById("total").innerText;

    // ENVIO PARA APPS SCRIPT
    fetch("https://script.google.com/macros/s/AKfycbzKME9QBU6zCLcQWhwUCBs5s7oaa6MqAbFHPePYAJPgQ9_iVLmhW4Tj0GsPqpWdMhCp/exec", {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ nome, telefone, endereco, itens, total })
    });

    // WHATSAPP ORGANIZADO
    const msg = encodeURIComponent(
        `📦 *Novo Pedido!*

👤 *Nome:* ${nome}
📱 *Telefone:* ${telefone}
🏠 *Endereço:* ${endereco}

🛒 *Itens:*
${listaTexto}

💰 *Total:* ${total}

Obrigado!`
    );
    window.open(`https://wa.me/5531987616316?text=${msg}`, "_blank");
    document.getElementById("loader").style.display = "none";
    mostrarTelaFinal();
}
