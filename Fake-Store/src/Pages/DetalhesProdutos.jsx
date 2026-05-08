import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import styles from './DetalhesProdutos.module.css';

function DetalhesProdutos() {
    const { id } = useParams();
    const [produto, setProduto] = useState(null);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState(false);

    useEffect(() => {
        fetch(`https://fakestoreapi.com/products/${id}`)
            .then((resposta) => {
                if (!resposta.ok) throw new Error('Produto não encontrado');
                return resposta.json();
            })
            .then((dados) => {
                if (!dados) throw new Error('Produto inexistente');
                setProduto(dados);
                setCarregando(false);
            })
            .catch(() => {
                setErro(true);
                setCarregando(false);
            });
    }, [id]);

    if (carregando) {
        return (
            <div className={styles.container}>
                <h2 style={{ color: '#fff' }}>Buscando detalhes do produto... 📦</h2>
            </div>
        );
    }

    if (erro || !produto) {
        return (
            <div className={styles.container}>
                <div style={{ textAlign: 'center', color: '#fff' }}>
                    <h2>Produto não encontrado! 🚫</h2>
                    <Link to="/" className={styles.btnVoltar}>
                        Voltar para a loja
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <div className={styles.produtoCard}>
                {/* LADO ESQUERDO: IMAGEM */}
                <img src={produto.image} alt={produto.title} className={styles.imagemProduto} />

                {/* LADO DIREITO: INFORMAÇÕES */}
                <div className={styles.infoSetor}>
                    <p className={styles.categoria}>{produto.category}</p>
                    <h1 className={styles.titulo}>{produto.title}</h1>
                    <h2 className={styles.preco}>R$ {produto.price.toFixed(2)}</h2>

                    <p className={styles.descricao}>{produto.description}</p>

                    <div className={styles.avaliacao}>
                        ⭐ <strong>{produto.rating?.rate}</strong> / 5
                        <span style={{ color: '#888', marginLeft: '5px' }}>
                            ({produto.rating?.count} avaliações)
                        </span>
                    </div>

                    <Link to="/" className={styles.btnVoltar}>
                        ⬅ Voltar para a Loja
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default DetalhesProdutos;
