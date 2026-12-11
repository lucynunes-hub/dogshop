
const Produto = (props) => {
    return (
        <article className="card-produto">
            <img
                src={props.imagem}
                alt={props.nome}
            />

            <div className="conteudo-produto">
                <span className="categoria-produto">
                    {props.categoria}
                </span>

                <h3>{props.nome}</h3>

                <p className="descricao-produto">
                    {props.descricao}
                </p>

                <p className="preco-produto">
                    {props.preco}
                </p>
            </div>
        </article>
    );
};

export default Produto;
