import { Mail, Package, Phone, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { CATEGORIES } from '../data/categories';
import './Footer.scss';

export default function Footer({ onSelectCategory, onGoHome }) {
  const { t, localize } = useLanguage();
  const { openOrders } = useCart();

  return (
    <footer className="vera-footer">
      <div className="vera-footer__grid">
        <div className="vera-footer__brand-col">
          <button type="button" className="vera-footer__brand-btn" onClick={onGoHome}>
            <Sparkles size={18} />
            <span>VERA</span>
          </button>
          <p className="vera-footer__desc">{t('footer.description')}</p>
        </div>

        <div className="vera-footer__col">
          <h3 className="vera-footer__heading">{t('footer.sectionsTitle')}</h3>
          <div className="vera-footer__links">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className="vera-footer__link"
                onClick={() => onSelectCategory(cat.id)}
              >
                {localize(cat.title)}
              </button>
            ))}
          </div>
        </div>

        <div className="vera-footer__col">
          <h3 className="vera-footer__heading">{t('footer.deliveryTitle')}</h3>
          <strong className="vera-footer__cities">{t('footer.deliveryCities')}</strong>
          <p className="vera-footer__note">{t('footer.deliveryNote')}</p>
          <div className="vera-footer__pay-badges">
            <span>FIB</span>
            <span>FastPay</span>
            <span>{t('cart.payments.cod.name')}</span>
          </div>
        </div>

        <div className="vera-footer__col">
          <h3 className="vera-footer__heading">{t('footer.supportTitle')}</h3>
          <a href="tel:075011112222" className="vera-footer__contact-link">
            <Phone size={15} />
            <span dir="ltr">075011112222</span>
          </a>
          <a
            href="mailto:support@veraluxury.krd"
            className="vera-footer__contact-link"
          >
            <Mail size={15} />
            <span dir="ltr">support@veraluxury.krd</span>
          </a>
          <p className="vera-footer__note">{t('footer.supportHours')}</p>
          <button
            type="button"
            className="vera-footer__orders-link"
            onClick={openOrders}
          >
            <Package size={15} />
            <span>{t('footer.myOrdersLink')}</span>
          </button>
        </div>
      </div>

      <div className="vera-footer__bottom">
        <p>{t('footer.copyright')}</p>
      </div>
    </footer>
  );
}
