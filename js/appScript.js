function doPost(e) {
    const ss = SpreadsheetApp.openById("1pDX0q1TMQuzhllw9rvjPg-Rbz5WQnb6koDQRhm0PfLQ");
    const sh = ss.getSheetByName("Pedidos");
   
    console.log('doPost e ' + e);
    
    const dados = JSON.parse(e.postData.contents);
    console.log('dados ' + dados);

    const linha = [
        new Date(),
        dados.nome,
        dados.telefone,
        dados.endereco,
        JSON.stringify(dados.itens),
        dados.total
    ];
    
    console.log('linha ' + linha);

    sh.appendRow(linha);
    
    console.log('linha appendRow ' + linha);

    return ContentService.createTextOutput(
        JSON.stringify({ status: "ok" })
    ).setMimeType(ContentService.MimeType.JSON);
}
