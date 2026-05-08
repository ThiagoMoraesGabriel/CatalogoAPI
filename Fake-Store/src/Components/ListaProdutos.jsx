import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './ListaProdutos.module.css'; // Importando como objeto 'styles'

function ListaProdutos() {
    const [produtos, setProdutos] = useState([]);
    const [carregando, setCarregando] = useState(true);

    useEffect(() => {
        fetch('https://fakestoreapi.com/products/')
            .then((resposta) => resposta.json())
            .then((dados) => {
                setProdutos(dados);
                setCarregando(false);
            });
    }, []);

    if (carregando) {
        return (
            <div className={styles.lojaContainer}>
                <p style={{ color: '#fff', textAlign: 'center' }}>
                    Carregando lista de produtos...
                </p>
            </div>
        );
    }

    return (
        <div className={styles.lojaContainer}>
            <h1 className={styles.tituloLoja}>Nossa Loja Virtual 🛍️</h1>

            <div className={styles.gridProdutos}>
                {produtos.map((produto) => (
                    <div key={produto.id} className={styles.produtoCard}>
                        <img
                            src={produto.image}
                            alt={produto.title}
                            className={styles.produtoImagem}
                        />

                        <h3 className={styles.produtoTitulo}>{produto.title}</h3>

                        <p className={styles.produtoPreco}>R$ {produto.price.toFixed(2)}</p>

                        <Link to={`/produtos/${produto.id}`} className={styles.btnDetalhes}>
                            Ver Detalhes
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ListaProdutos;
