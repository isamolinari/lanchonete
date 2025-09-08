import React, { useState } from 'react';

// Array de produtos com nome, preço e imagem.
const products = [
  {
    id: '1',
    name: 'X-Salada',
    price: 18.50,
    imageUrl: 'https://placehold.co/150x150/F5A7A7/FFFFFF?text=X-Salada',
  },
  {
    id: '2',
    name: 'X-Bacon',
    price: 20.00,
    imageUrl: 'https://placehold.co/150x150/9F5F5F/FFFFFF?text=X-Bacon',
  },
  {
    id: '3',
    name: 'Cachorro Quente',
    price: 12.00,
    imageUrl: 'https://placehold.co/150x150/C6D8E2/000000?text=Hot+Dog',
  },
  {
    id: '4',
    name: 'Batata Frita',
    price: 9.90,
    imageUrl: 'https://placehold.co/150x150/FFEB3B/000000?text=Fritas',
  },
  {
    id: '5',
    name: 'Refrigerante',
    price: 6.00,
    imageUrl: 'https://placehold.co/150x150/B3E5FC/000000?text=Refrigerante',
  },
  {
    id: '6',
    name: 'Água',
    price: 3.50,
    imageUrl: 'https://placehold.co/150x150/E0E0E0/000000?text=Água',
  },
];

const App = () => {
  // Estado para armazenar os produtos no carrinho
  const [cart, setCart] = useState([]);

  // Função para adicionar um produto ao carrinho
  const handleAddToCart = (product) => {
    // Verifica se o produto já está no carrinho
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
      // Se sim, incrementa a quantidade
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    } else {
      // Se não, adiciona o novo item com quantidade 1
      setCart((prevCart) => [...prevCart, { ...product, quantity: 1 }]);
    }
  };

  // Função para remover um item do carrinho
  const handleRemoveFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  // Calcular o preço total do carrinho
  const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  // Função para simular a finalização do pedido
  const handleCheckout = () => {
    if (cart.length > 0) {
      alert(`Pedido finalizado! Total: R$ ${totalPrice.toFixed(2)}`);
      setCart([]); // Limpa o carrinho
    } else {
      alert('Seu carrinho está vazio!');
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col font-sans antialiased">
      {/* Cabeçalho */}
      <header className="bg-white shadow-sm py-6 px-4">
        <h1 className="text-3xl font-bold text-center text-gray-800">Menu da Lanchonete</h1>
      </header>

      {/* Container principal com os produtos */}
      <main className="flex-1 container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              onClick={() => handleAddToCart(product)}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 cursor-pointer overflow-hidden"
            >
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-48 object-cover rounded-t-lg"
              />
              <div className="p-4">
                <h3 className="text-xl font-semibold text-gray-900">{product.name}</h3>
                <p className="text-lg text-green-600 mt-2 font-bold">
                  R$ {product.price.toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Resumo do carrinho */}
      <div className="bg-white shadow-sm py-4 px-4 border-t-2 border-gray-200">
        <h2 className="text-2xl font-bold text-gray-800">Seu Pedido</h2>
        <ul className="mt-2">
          {cart.map((item) => (
            <li key={item.id} className="flex justify-between items-center text-gray-700">
              <span className="flex-1">{item.name} x {item.quantity}</span>
              <span className="font-semibold">R$ {(item.price * item.quantity).toFixed(2)}</span>
              <button
                onClick={() => handleRemoveFromCart(item.id)}
                className="ml-4 text-red-500 hover:text-red-700 transition-colors duration-200"
              >
                Remover
              </button>
            </li>
          ))}
        </ul>
        <div className="flex justify-between mt-4 font-bold text-xl text-gray-800 border-t pt-2 border-gray-300">
          <span>Total</span>
          <span>R$ {totalPrice.toFixed(2)}</span>
        </div>
        <button
          onClick={handleCheckout}
          className="w-full mt-4 py-3 bg-green-600 text-white font-bold text-lg rounded-md hover:bg-green-700 transition-colors duration-200"
        >
          Finalizar Compra
        </button>
      </div>
    </div>
  );
};

export default App;
