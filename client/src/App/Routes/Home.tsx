import type React from "react"
import { useState } from "react"
import { cotacao } from "../../Utils/Cotacao";
import styles from './Home.module.css';

interface changeData{
    ask: string
    bid: string
}

export function Home(){
    const [moedaOne, setMoedaOne] = useState('');
    const [newValue, setNewValue] = useState('');
    const [moedaTwo, setMoedaTwo] = useState('');
    const [resposta, setResposta] = useState<Record<string, changeData>| null>(null);
    const [doisValores, setDoisValores] = useState('');

    const handleSubmit = async (e: React.FormEvent) =>{
        e.preventDefault();

        if (!moedaOne || !moedaTwo) return;
        
        const parDeMoedas = moedaOne + moedaTwo;
        setDoisValores(parDeMoedas);

        try{

            const response = await fetch(`http://localhost:8080/api/coin/${moedaOne}/para/${moedaTwo}`, {
                method: 'GET'       
            })
            if (response.ok){
                const data = await response.json()
                setResposta(data);
                console.log(data);
            }else{
                console.error("Falha na resposta")
                setResposta(null);
                return;
            }
        }catch(error){
            console.error("falha no response", error);
            setResposta(null);
        }

    }

    const taxaCambio = resposta && resposta[doisValores] ? resposta[doisValores].ask : "0";

    const resultado = cotacao({valor: parseFloat(taxaCambio).toFixed(2), novoValor: parseFloat(newValue).toFixed(2)});

    return(
        <div className={styles.container}>
            <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.inputGroup}>
                    <label className={styles.label}>Moeda 1</label>
                    <select className={styles.input} value={moedaOne} onChange={(e)=> setMoedaOne(e.target.value)}>
                        <option value="">Selecione...</option>
                        <option value="BRL">BRL</option>
                        <option value="USD">USD</option>
                        <option value="EUR">EUR</option>
                        <option value="GBP">GBP</option>
                        <option value="JPY">JPY</option>
                        <option value="CAD">CAD</option>
                        <option value="AUD">AUD</option>
                        <option value="ARS">ARS</option>
                        <option value="BTC">BTC</option>
                    </select>
                </div>
                
                <div className={styles.inputGroup}>
                    <label className={styles.label}>Moeda 2</label>
                    <select className={styles.input} value={moedaTwo} onChange={(e)=> setMoedaTwo(e.target.value)}>
                        <option value="">Selecione...</option>
                        <option value="BRL">BRL</option>
                        <option value="USD">USD</option>
                        <option value="EUR">EUR</option>
                        <option value="GBP">GBP</option>
                        <option value="JPY">JPY</option>
                        <option value="CAD">CAD</option>
                        <option value="AUD">AUD</option>
                        <option value="ARS">ARS</option>
                        <option value="BTC">BTC</option>
                    </select>
                </div>
                
                <button className={styles.button} type="submit">Enviar</button>
            </form>
            
            {resposta && resposta[doisValores] &&(
                <div className={styles.resultContainer}>
                    <p className={styles.taxaText}>Taxa de câmbio: <strong>{resposta[doisValores].ask}</strong></p>
                    
                    <div className={styles.inputGroup}>
                        <label className={styles.label}>Digite o valor que você quer converter</label>
                        <input className={styles.input} type="text" value={newValue} onChange={(e) => setNewValue(e.target.value)} />
                    </div>
                    
                    <p className={styles.resultadoFinal}>Resultado: <span>{resultado}</span></p>
                </div> 
            )}
        </div>
    )
}