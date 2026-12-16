import { useMemo, useState } from 'react';

function UseMemoHook() {
const [search, setSearch] = useState("");
const [count, setCount] = useState(0);

const products = [
{ id: 1, name: 'Mouse', price: 1000 },
{ id: 2, name: 'Keyboard', price: 1500 },
{ id: 3, name: 'Monitor', price: 10000 },
{ id: 4, name: 'Headphones', price: 2000 },
{ id: 5, name: 'Laptop', price: 50000 }
];

    const filteredProducts = useMemo(() => {
        console.log('Filtering products...');

    return products.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())
    );
},[search]);

return ( 
    <div> 
        <h1>Product Search</h1>


  <input
    type="text"
    placeholder="Search Product"
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />

 

  <button onClick={() => setCount(count + 1)}>
    Count: {count}
  </button>

  <h2>Products</h2>

  {filteredProducts.map((product) => (
    <div key={product.id}>
      <h3>{product.name}</h3>
      <p>{product.price}</p>
    </div>
  ))}
</div>
    );
}

export default UseMemoHook;
