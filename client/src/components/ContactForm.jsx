import { boutique } from '../data/boutique.js';
import styles from './ContactForm.module.css';

export default function ContactForm() {
  return (
    <form className={styles.form} onSubmit={(event) => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      const message = [
        `Здравствуйте! Меня зовут ${form.get('name')}.`,
        `Мой контакт: ${form.get('contact')}.`,
        form.get('message') ? `Сообщение: ${form.get('message')}` : ''
      ].filter(Boolean).join('\n');
      window.open(`${boutique.whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    }}>
      <label>Имя<input required name="name" placeholder="Ваше имя" /></label>
      <label>Телефон или мессенджер<input required name="contact" placeholder="+7 или @username" /></label>
      <label>Сообщение<textarea name="message" rows="4" placeholder="Расскажите, какой аромат ищете" /></label>
      <button type="submit">Продолжить в WhatsApp</button>
    </form>
  );
}
