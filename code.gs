function doPost(e) {
    try {
        Logger.log("Chegou no doPost");

        const ss = SpreadsheetApp.openById("1pDX0q1TMQuzhllw9rvjPg-Rbz5WQnb6koDQRhm0PfLQ");
        const sh = ss.getSheetByName("Pedidos");
        let quantTradicional = 0;
        let quantMini = 0;
        let quantCostela = 0;
        let quantFrango = 0;
        let quantGoiabada = 0;
        let quantRequeijao = 0;
        let quantProvolone = 0;
        let quant3Queijos = 0;

        const dados = JSON.parse(e.postData.contents);
        Logger.log(">>>>dados " + dados);
        dados.itens.forEach(dado => {
            if (dado.produto == 'trad') quantTradicional = dado.qtde;
            else if (dado.produto == 'mini') quantMini = dado.qtde;
            else if (dado.produto == 'rech_cost') quantCostela = dado.qtde;
            else if (dado.produto == 'rech_fran') quantFrango = dado.qtde;
            else if (dado.produto == 'rech_goi') quantGoiabada = dado.qtde;
            else if (dado.produto == 'rech_req') quantRequeijao = dado.qtde;
            else if (dado.produto == 'provol') quantProvolone = dado.qtde;
            else if (dado.produto == '3queijo') quant3Queijos = dado.qtde;

        });

        const linha = [
             new Date(),
            dados.nome,
            dados.telefone,
            dados.rua, 
            dados.numero, 
            dados.bairro, 
            dados.cidade, 
            dados.estado,
            quantTradicional,
            quantMini,
            quantCostela,
            quantFrango,
            quantGoiabada,
            quantRequeijao,
            quantProvolone,
            quant3Queijos,
            dados.total
        ];

        sh.appendRow(linha);
        Logger.log(">>>> sh.appendRow SUCESSO ");

        return ContentService.createTextOutput(
            JSON.stringify({ status: "ok" })
        ).setMimeType(ContentService.MimeType.JSON);
    } catch (error) {
        Logger.log("Erro ao eviar dados para a planilha " + error);
    }
}
