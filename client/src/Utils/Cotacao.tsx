interface CotacaoProps{
    valor: string
    novoValor: string
}

export function cotacao({valor, novoValor}:CotacaoProps){
    const resultado = +parseFloat(valor).toFixed(2) * +parseFloat(novoValor).toFixed(2)
    if (resultado){
        return resultado.toFixed(2)
    }
    return null
}