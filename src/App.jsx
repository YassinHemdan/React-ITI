import ProductList from "./components/ProductList";
import products from "./data/products";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100">

      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto py-6 px-4">
          <h1 className="text-3xl font-bold text-gray-900">
            Our Products
          </h1>
          <p className="text-gray-500 mt-1">
            Browse our amazing collection
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-8 px-4">
        <ProductList products={products} />
      </main>

    </div>
  );
}

export default App;