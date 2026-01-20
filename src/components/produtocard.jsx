import './ProdutoCard.scss';

// Recebendo dados via props
const ProdutoCard = ({ nome, preco, descricao }) => {
  return (
    <div className="produto-card">
      <div className="imagem-placeholder">📦</div>
      <h3>{nome}</h3>
      <p>{descricao}</p>
      <span className="preco">R$ {preco}</span>
      <button>Comprar</button>
    </div>
  );
};

export default ProdutoCard;