import products from '../data/products.json';
import ProductCard from './ProductCard';

export default function ProductCatalog() {
  return (
    <section id="produk" className="section product-catalog" aria-labelledby="product-title">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title" id="product-title">{products.sectionTitle}</h2>
          <p className="section-subtitle">{products.sectionSubtitle}</p>
        </div>
        <div className="product-grid">
          {products.categories.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
