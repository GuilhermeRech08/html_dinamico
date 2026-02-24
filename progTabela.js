
const relatorio = document.getElementById('relatorio')
const gerar = document.getElementById('gerar')
const resRelat = document.getElementById('resRelat')

console.log(relatorio)
console.log(gerar)
console.log(resRelat)

gerar.addEventListener('click', () =>{

    const saldo = Number(document.getElementById('saldo').value)
    const relatorioTabela = `

    <h3> Injeção de html</h3>
        <table border = "1">
            <thead>
                <tr><th>Título</th></tr>
            </thead>
            <tbody>
                <tr><td>Valor</td></tr>
            </tbody>
        </table>


    `

    const relatorioTexto = `
        <h3> Injeção de html</h3>
        <p> Inserindo HTML
    `

    if(relatorio.value == 'tab'){
        resRelat.innerHTML = relatorioTabela
    }else if(relatorio.value == 'text'){
        resRelat.innerHTML = relatorioTexto
    }

    resRelat.innerHTML = relatorioTabela
})