import { useState } from "react";
import "./styles.css";
import logo from "./assets/pudim-potiguar.jpeg";

const produtos = [
  { id: 1, nome: "Pudim 220ml", preco: 12 },
  { id: 2, nome: "Pudim 500ml", preco: 25 },
  { id: 3, nome: "Empadão", preco: 45 },
  { id: 4, nome: "Empadinha", preco: 5 },
  { id: 5, nome: "Pastel de Forno", preco: 10 },
  { id: 6, nome: "Refrigerante", preco: 8 }
];

export default function App() {
  const [carrinho, setCarrinho] = useState([]);
  const [nome, setNome] = useState("");
  const [endereco, setEndereco] = useState("");
  const [pagamento, setPagamento] = useState("");
  const [finalizado, setFinalizado] = useState(false);

  function adicionar(p) {
    const existe = carrinho.find(i => i.id === p.id);

    if (existe) {
      setCarrinho(
        carrinho.map(i =>
          i.id === p.id ? { ...i, quantidade: i.quantidade + 1 } : i
        )
      );
    } else {
      setCarrinho([...carrinho, { ...p, quantidade: 1 }]);
    }
  }

  function aumentar(id) {
    setCarrinho(
      carrinho.map(i =>
        i.id === id ? { ...i, quantidade: i.quantidade + 1 } : i
      )
    );
  }

  function diminuir(id) {
    setCarrinho(
      carrinho
        .map(i =>
          i.id === id ? { ...i, quantidade: i.quantidade - 1 } : i
        )
        .filter(i => i.quantidade > 0)
    );
  }

  function total() {
    return carrinho.reduce((a, i) => a + i.preco * i.quantidade, 0);
  }

 function finalizar() {
  if (!nome || !endereco || !pagamento) {
    alert("Preencha todos os campos");
    return;
  }

  let mensagem = `🍮 *Novo Pedido - Pudim Potiguar*%0A%0A`;
  mensagem += `👤 Nome: ${nome}%0A`;
  mensagem += `📍 Endereço: ${endereco}%0A`;
  mensagem += `💳 Pagamento: ${pagamento}%0A%0A`;
  mensagem += `🛒 Produtos:%0A`;

  carrinho.forEach(item => {
    mensagem += `- ${item.nome} x${item.quantidade} = R$ ${item.preco * item.quantidade}%0A`;
  });

  mensagem += `%0A💰 Total: R$ ${total()}`;

  const numeroWhatsApp = "5584996708089"; // 🔴 TROQUE PELO SEU NÚMERO

  const url = `https://wa.me/${numeroWhatsApp}?text=${mensagem}`;

  window.open(url, "_blank");
}
  if (finalizado) {
    return (
      <div className="container">
        <h1>🎉 Pedido realizado!</h1>
        <p>Obrigado {nome}</p>
        <p>Total: R$ {total()}</p>
      </div>
    );
  }

  return (
    <div>
      <div className="header">
  <img
    src={logo}
    alt="Pudim Potiguar"
    className="banner"
  />
  <h1>🍮 Pudim Potiguar</h1>
</div>

      <div className="container">

        <h2>Produtos</h2>

        <div className="grid">
          {produtos.map(p => (
            <div className="card" key={p.id}>
              <h3>{p.nome}</h3>
              <p>R$ {p.preco}</p>
              <button className="btn" onClick={() => adicionar(p)}>
                Adicionar
              </button>
            </div>
          ))}
        </div>

        <div className="carrinho">
          <h2>🛒 Carrinho</h2>

          {carrinho.map(i => (
            <div className="item" key={i.id}>
              <span>
                {i.nome} ({i.quantidade})
              </span>
              <div>
                <button onClick={() => diminuir(i.id)}>➖</button>
                <button onClick={() => aumentar(i.id)}>➕</button>
              </div>
            </div>
          ))}

          <h3>Total: R$ {total()}</h3>
        </div>

        <div className="checkout">
          <h2>📦 Checkout</h2>

          <input placeholder="Nome" onChange={e => setNome(e.target.value)} />
          <input placeholder="Endereço" onChange={e => setEndereco(e.target.value)} />

          <select onChange={e => setPagamento(e.target.value)}>
            <option value="">Pagamento</option>
            <option>PIX</option>
            <option>Cartão</option>
            <option>Dinheiro</option>
          </select>

          <button className="finalizar" onClick={finalizar}>
            Finalizar Pedido
          </button>
        </div>

      </div>
    </div>
  );
}