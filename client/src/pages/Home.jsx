import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, Gift, ShieldCheck, MapPin } from 'lucide-react';
import { products, dictionaries } from '../data/products.js';
import { boutique } from '../data/boutique.js';
import { setSeo } from '../utils.js';
import SectionTitle from '../components/SectionTitle.jsx';
import ProductGrid from '../components/ProductGrid.jsx';
import ScrollReveal from '../components/ScrollReveal.jsx';
import BoutiqueInfo from '../components/BoutiqueInfo.jsx';
import styles from './Pages.module.css';
import { useEffect } from 'react';

const families = [
  { key: 'woody', description: 'Тёплые и глубокие' },
  { key: 'fresh', description: 'Лёгкие и чистые' },
  { key: 'floral', description: 'Нежные и выразительные' },
  { key: 'oriental', description: 'Пряные и обволакивающие' }
];
const featuredSlugs = ['amouage-reflection', 'amouage-guidance', 'clive-christian-iconic-feminine', 'clive-christian-blonde-amber', 'clive-christian-matsukita'];

export default function Home() {
  useEffect(() => setSeo({
    title: `${boutique.name} | Премиальный каталог парфюмерии`,
    description: `Светлый каталог премиального парфюмерного бутика ${boutique.name} с подбором ароматов, распивом и консультацией менеджера.`
  }), []);

  return (
    <>
      <section className={`${styles.hero} section`}>
        <div className={styles.heroText}>
          <span className={styles.heroEyebrow}>Nurr.Parfum · парфюмерный бутик</span>
          <h1>Аромат, который <em>остаётся с вами</em></h1>
          <p>Откройте аромат, к которому захочется возвращаться. Выберите полный флакон или познакомьтесь с композицией в небольшом объёме.</p>
          <div className={styles.cta}>
            <Link className="btn primary" to="/catalog">Смотреть каталог</Link>
            <Link className="btn" to="/decant">Ароматы на распив</Link>
          </div>
          <div className={styles.heroFacts} aria-label="Преимущества бутика">
            <span><ShieldCheck size={18} /> Оригинальные ароматы</span>
            <span><Gift size={18} /> Удобный объём</span>
            <span><MapPin size={18} /> Бутик в Дербенте</span>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <img src={`${import.meta.env.BASE_URL}perfumes/clive-christian-blonde-amber.jpg`} alt="Флакон Clive Christian Blonde Amber" fetchPriority="high" />
          <div className={styles.heroVisualNote}><span>Искусство выбирать</span><strong>свой аромат</strong></div>
        </div>
      </section>

      <ScrollReveal className="section">
        <div className={styles.sectionHead}>
          <SectionTitle kicker="Новые в каталоге" title="Ароматы, которые хочется узнать ближе" text="Amouage и Clive Christian. Изучите новые позиции и уточните детали у менеджера." />
          <Link className={styles.textLink} to="/catalog">Весь каталог <ArrowRight size={18} /></Link>
        </div>
        <ProductGrid products={featuredSlugs.map((slug) => products.find((product) => product.slug === slug))} />
      </ScrollReveal>

      <ScrollReveal className={`${styles.familySection} section`}>
        <SectionTitle kicker="Найдите своё направление" title="Как звучит ваше настроение?" />
        <div className={styles.familyGrid}>
          {families.map((family, index) => <Link key={family.key} to={`/catalog?family=${family.key}`} className={styles.familyCard}>
            <span className={styles.familyIndex}>0{index + 1}</span>
            <div><h3>{dictionaries.family[family.key]}</h3><p>{family.description}</p></div>
            <ArrowRight size={22} aria-hidden="true" />
          </Link>)}
        </div>
      </ScrollReveal>

      <ScrollReveal className={`${styles.decantSection} section`}>
        <div className={`${styles.split} ${styles.decantSplit}`}>
          <div>
            <SectionTitle kicker="Знакомство с ароматом" title="Сначала почувствуйте. Потом решайте." text="Распив позволяет носить аромат несколько дней. Выберите 5 или 10 мл, прежде чем покупать полный флакон." />
            <Link className="btn primary" to="/decant">Как устроен распив</Link>
          </div>
          <div className={styles.decantVisual} aria-label="Преимущества распива">
            <span className={styles.decantVolume}>05 <small>мл</small></span>
            <span className={styles.decantVolume}>10 <small>мл</small></span>
            <div className={styles.glassList}>
            {['Оригинальные флаконы', 'Чистые атомайзеры', 'Бережная упаковка', 'Подбор менеджера'].map((item) => <p key={item}><BadgeCheck size={18} />{item}</p>)}
            </div>
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal className="section">
        <SectionTitle kicker="Контакты" title="Адрес и связь" />
        <BoutiqueInfo />
      </ScrollReveal>
    </>
  );
}
