
import { useEffect, useState } from 'react';

import Header from './components/Header';
import Sobre from './components/Sobre';
import Servicos from './components/Servicos';
import BuscaProduto from './components/BuscaProduto';
import Produto from './components/Produto';
import Contato from './components/Contato';
import Footer from './components/Footer';

import './App.css';

const URL_PRODUTOS =
    'https://lucynunes-hub.github.io/inicial/produtos.json';

const imagens = {
    '/imagens/RACAO.png': 'https://raw.githubusercontent.com/lucynunes-hub/inicial/main/imagens/RACAO.png',
    '/imagens/BRINQ.png': 'https://raw.githubusercontent.com/lucynunes-hub/inicial/main/imagens/BRINQ.png',
    '/imagens/S.png': 'https://raw.githubusercontent.com/lucynunes-hub/inicial/main/imagens/S.png',
    '/imagens/RACAOO.png': 'https://raw.githubusercontent.com/lucynunes-hub/inicial/main/imagens/RACAOO.png',
    '/imagens/BRIN.png': 'https://raw.githubusercontent.com/lucynunes-hub/inicial/main/imagens/BRIN.png',
    '/imagens/SHAMPOO.png': 'https://raw.githubusercontent.com/lucynunes-hub/inicial/main/imagens/SHAMPOO.png'
};

const App = () => {
    const [produtos, setProdutos] = useState([]);
    const [busca, setBusca] = useState('');
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState('');

    useEffect(() => {
        const buscarProdutos = async () => {
            try {
                const resposta = await fetch(URL_PRODUTOS);

                if (!resposta.ok) {
                    throw new Error('Não foi possível carregar os produtos.');
                }

                const dados = await resposta.json();
                setProdutos(dados);
            } catch (erro) {
                setErro(erro.message);
            } finally {
                setCarregando(false);
            }
        };

        buscarProdutos();
    }, []);

    const produtosFiltrados = produtos.filter((produto) => {
        const termo = busca.toLowerCase().trim();

        return (
            produto.nome.toLowerCase().includes(termo) ||
            produto.descricao.toLowerCase().includes(termo) ||
            produto.categoria.toLowerCase().includes(termo)
        );
    });

    return (
        <>
            <Header />

            <Sobre />

            <Servicos />

            <section id="produtos" className="secao secao-produtos">
                <div className="titulo-secao">
                    <p className="subtitulo">Escolhas para o seu pet</p>
                    <h2>Nossos produtos</h2>
                    <p className="texto-intro">
                        Encontre produtos para cuidar, alimentar e divertir seu melhor amigo.
                    </p>
                </div>

                <BuscaProduto
                    busca={busca}
                    setBusca={setBusca}
                />

                {carregando && <p>Carregando produtos...</p>}

                {erro && <p className="mensagem-erro">{erro}</p>}

                {!carregando && !erro && produtosFiltrados.length === 0 && (
                    <p>Nenhum produto encontrado.</p>
                )}

                <div className="lista-cards">
                    {produtosFiltrados.map((produto) => (
                        <Produto
                            key={produto.id}
                            nome={produto.nome}
                            preco={produto.preco}
                            categoria={produto.categoria}
                            imagem={imagens[produto.imagem]}
                            descricao={produto.descricao}
                        />
                    ))}
                </div>
            </section>

            <Contato />

            <Footer />
        </>
    );
};

export default App;
