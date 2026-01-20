import { useState, useEffect } from 'react';
import ProdutoCard from './components/produtocard';
import './styles/main.scss';

function App() {
  // Estados para lista de produtos e controle de carregamento
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  
  // Estado para controlar os campos do formulário (Requisito 4)
  const [form, setForm] = useState({ nome: '', preco: '', descricao: '' });

  // Simulação de API com useEffect (Requisito 5)
  useEffect(() => {
    const timer = setTimeout(() => {
      setProdutos([
        { id: 1, nome: "Teclado Mecânico", preco: "299,90", descricao: "Switch Blue RGB" },
        { id: 2, nome: "Mouse Gamer", preco: "150,00", descricao: "12000 DPI Óptico" }
      ]);
      setCarregando(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  // Função para cadastrar novo produto (Requisito 4)
  const handleAdicionar = (e) => {
    e.preventDefault(); // Impede o recarregamento da página
    const novoProduto = { 
      ...form, 
      id: Date.now() // Gera um ID único baseado no tempo
    };
    
    setProdutos([...produtos, novoProduto]); // Adiciona o novo produto à lista
    setForm({ nome: '', preco: '', descricao: '' }); // Limpa os campos do formulário
  };

  return (
    <div className="container">
      <h1>Catálogo de Produtos</h1>

      {/* Formulário Controlado (Requisito 4) */}
      <section className="cadastro-section">
        <h2>Cadastrar Novo Item</h2>
        <form onSubmit={handleAdicionar} className="produto-form">
          <input 
            placeholder="Nome do Produto" 
            value={form.nome}
            onChange={(e) => setForm({...form, nome: e.target.value})}
            required 
          />
          <input 
            placeholder="Preço (R$)" 
            type="text"
            value={form.preco}
            onChange={(e) => setForm({...form, preco: e.target.value})}
            required 
          />
          <textarea 
            placeholder="Descrição curta" 
            value={form.descricao}
            onChange={(e) => setForm({...form, descricao: e.target.value})}
            required 
          />
          <button type="submit">Adicionar ao Catálogo</button>
        </form>
      </section>

      <hr />

      {/* Listagem Dinâmica (Requisito 3 e 5) */}
      {carregando ? (
        <div className="loading">
          <p>Carregando produtos...</p>
        </div>
      ) : (
        <div className="lista-produtos">
          {/* Uso de .map e Props */}
          {produtos.map(p => (
            <ProdutoCard key={p.id} {...p} />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
