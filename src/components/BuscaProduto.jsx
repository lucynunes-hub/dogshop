
const BuscaProduto = (props) => {
    return (
        <div className="busca-produto">
            <input
                type="text"
                placeholder="Buscar produtos..."
                value={props.busca}
                onChange={(evento) => props.setBusca(evento.target.value)}
            />
        </div>
    );
};

export default BuscaProduto;
