import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { boutique } from '../data/boutique.js';
import { getProductPhotos } from '../data/productPhotos.js';
import { useCart } from '../cart/CartContext.jsx';
import { money } from '../utils.js';
import styles from './CartDrawer.module.css';

export default function CartDrawer() {
  const { items, count, total, open, setOpen, setQuantity, removeItem, clearCart } = useCart();
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.activeElement;
    closeRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.classList.add('lock-scroll');
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('lock-scroll');
      previous?.focus?.();
    };
  }, [open, setOpen]);

  if (!open) return null;

  const order = [
    `Здравствуйте! Хочу заказать в ${boutique.name}:`,
    ...items.map((item, index) => `${index + 1}. ${item.product.brand} ${item.product.name}, ${item.volume} — ${item.quantity} шт. × ${money(item.unitPrice)} = ${money(item.unitPrice * item.quantity)}`),
    `Итого: ${money(total)}`,
    'Подскажите, пожалуйста, наличие и условия получения.'
  ].join('\n');
  const whatsapp = `${boutique.whatsapp}?text=${encodeURIComponent(order)}`;

  return createPortal(
    <div className={styles.layer}>
      <button className={styles.backdrop} type="button" aria-label="Закрыть корзину" onClick={() => setOpen(false)} />
      <aside className={styles.drawer} role="dialog" aria-modal="true" aria-label="Корзина">
        <header className={styles.head}>
          <div><span>Ваш выбор</span><h2>Корзина <small>{count}</small></h2></div>
          <button ref={closeRef} className={styles.iconButton} type="button" aria-label="Закрыть корзину" onClick={() => setOpen(false)}><X size={22} /></button>
        </header>
        {items.length ? (
          <>
            <div className={styles.list}>
              {items.map((item) => {
                const [photo] = getProductPhotos(item.product);
                return <article className={styles.item} key={`${item.id}-${item.volume}`}>
                  <div className={styles.thumb}>{photo ? <img src={photo} alt="" /> : <ShoppingBag size={26} />}</div>
                  <div className={styles.details}>
                    <span>{item.product.brand}</span>
                    <strong>{item.product.name}</strong>
                    <span>{item.volume} · {money(item.unitPrice)}</span>
                    <div className={styles.itemBottom}>
                      <div className={styles.quantity} aria-label={`Количество ${item.product.name}`}>
                        <button type="button" aria-label="Уменьшить количество" onClick={() => setQuantity(item.id, item.volume, item.quantity - 1)}><Minus size={16} /></button>
                        <b>{item.quantity}</b>
                        <button type="button" aria-label="Увеличить количество" onClick={() => setQuantity(item.id, item.volume, item.quantity + 1)}><Plus size={16} /></button>
                      </div>
                      <button className={styles.remove} type="button" aria-label={`Убрать ${item.product.name} из корзины`} onClick={() => removeItem(item.id, item.volume)}><Trash2 size={17} /></button>
                    </div>
                  </div>
                </article>;
              })}
            </div>
            <footer className={styles.footer}>
              <button className={styles.clear} type="button" onClick={clearCart}>Очистить корзину</button>
              <div className={styles.total}><span>Итого</span><strong>{money(total)}</strong></div>
              <a className="btn primary" href={whatsapp} target="_blank" rel="noreferrer">Оформить в WhatsApp</a>
              <p>Состав заказа откроется в сообщении. Менеджер подтвердит наличие.</p>
            </footer>
          </>
        ) : <div className={styles.empty}><ShoppingBag size={42} /><h3>Корзина пуста</h3><p>Добавьте аромат из каталога.</p><button className="btn primary" type="button" onClick={() => setOpen(false)}>Продолжить выбор</button></div>}
      </aside>
    </div>,
    document.body
  );
}
