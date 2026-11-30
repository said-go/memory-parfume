import { Link } from 'react-router-dom';
import { ShoppingBag, Sparkles } from 'lucide-react';
import { dictionaries } from '../data/products.js';
import { getProductPhotos } from '../data/productPhotos.js';
import { money, productPath } from '../utils.js';
import PerfumeVisual from './PerfumeVisual.jsx';
import styles from './ProductCard.module.css';
import { useCart } from '../cart/CartContext.jsx';

export default function ProductCard({ product }) {
  const [imageSrc] = getProductPhotos(product);
  const { addItem } = useCart();
  const startingVolume = product.volumes[0];
  const startingPrice = product.pricesByVolume[startingVolume];

  return (
    <article className={styles.card}>
      <Link to={productPath(product)} className={styles.image}>
        <PerfumeVisual palette={product.images} imageSrc={imageSrc} label={`${product.brand} ${product.name}`} compact />
        {product.isNew && <span className={styles.badge}><Sparkles size={13} />New</span>}
      </Link>
      <div className={styles.body}>
        <p>{product.brand}</p>
        <Link to={productPath(product)}>{product.name}</Link>
        {(product.gender || product.family) && <span>{[dictionaries.gender[product.gender], dictionaries.family[product.family]].filter(Boolean).join(' · ')}</span>}
        <div className={styles.buyRow}>
          <strong>от {money(startingPrice)}</strong>
          <button type="button" aria-label={`Добавить ${product.brand} ${product.name}, ${startingVolume}, в корзину`} title="Добавить в корзину" onClick={() => addItem(product, startingVolume)}><ShoppingBag size={17} /></button>
        </div>
      </div>
    </article>
  );
}
