import ProductCard from './ProductCard.jsx';
import ScrollReveal from './ScrollReveal.jsx';
import styles from './ProductGrid.module.css';

export default function ProductGrid({ products }) {
  return (
    <div className={styles.grid}>
      {products.map((product) => <ScrollReveal key={product.id} className={styles.item}><ProductCard product={product} /></ScrollReveal>)}
    </div>
  );
}
