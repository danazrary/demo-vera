import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  CreditCard,
  MapPin,
  MessageCircle,
  Minus,
  Package,
  Phone,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  User,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  CONTACT_WAYS,
  DELIVERY_CITIES,
  PAYMENT_METHODS,
  useCart,
} from '../context/CartContext';
import './CartDrawer.scss';

export default function CartDrawer() {
  const { t, localize, formatPrice } = useLanguage();
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    selectedCity,
    setSelectedCity,
    selectedPayment,
    setSelectedPayment,
    subtotal,
    deliveryFee,
    grandTotal,
    orderTicket,
    confirmOrder,
    dismissTicket,
    openOrders,
  } = useCart();

  const [step, setStep] = useState('bag');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [contactWay, setContactWay] = useState('whatsapp');
  const [formError, setFormError] = useState(false);

  useEffect(() => {
    if (!isOpen || items.length === 0) {
      setStep('bag');
      setFormError(false);
    }
  }, [isOpen, items.length]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleEsc = (e) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, closeCart]);

  const handleProceedToForm = () => {
    setFormError(false);
    setStep('form');
  };

  const handleSubmitOrder = (event) => {
    event.preventDefault();
    if (!fullName.trim() || !phone.trim() || !address.trim()) {
      setFormError(true);
      return;
    }
    setFormError(false);
    confirmOrder({
      fullName,
      phone,
      address,
      contactWay,
    });
    setFullName('');
    setPhone('');
    setAddress('');
    setStep('bag');
  };

  const handleViewSavedOrders = () => {
    dismissTicket();
    openOrders();
  };

  return (
    <div
      className="vera-cart-root"
      data-open={isOpen}
      aria-hidden={!isOpen}
      inert={!isOpen}
    >
      <div className="vera-cart-backdrop" onClick={closeCart} />

      <aside
        className="vera-cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-label={t('cart.title')}
      >
        <div className="vera-cart-drawer__header">
          <div className="vera-cart-drawer__title-wrap">
            <ShoppingBag size={20} />
            <h2 className="vera-cart-drawer__title">
              {step === 'form' && !orderTicket && items.length > 0
                ? t('cart.formTitle')
                : t('cart.title')}
            </h2>
          </div>

          <button
            type="button"
            className="vera-cart-drawer__close"
            onClick={closeCart}
            aria-label={t('modal.close')}
          >
            <X size={20} />
          </button>
        </div>

        <div className="vera-cart-drawer__body">
          {orderTicket ? (
            <div className="vera-cart-ticket">
              <div className="vera-cart-ticket__icon">
                <CheckCircle2 size={42} />
              </div>

              <span className="vera-cart-ticket__badge">{t('cart.ticketBadge')}</span>
              <h3 className="vera-cart-ticket__title">{t('cart.ticketTitle')}</h3>

              <div className="vera-cart-ticket__number-box">
                <span>{t('cart.ticketNumberLabel')}</span>
                <strong>{orderTicket.ticketId}</strong>
              </div>

              <div className="vera-cart-ticket__meta">
                {orderTicket.customer?.fullName && (
                  <div>
                    <span>{t('cart.ticketCustomer')}</span>
                    <strong>{orderTicket.customer.fullName}</strong>
                  </div>
                )}
                {orderTicket.customer?.phone && (
                  <div>
                    <span>{t('cart.ticketPhone')}</span>
                    <strong dir="ltr">{orderTicket.customer.phone}</strong>
                  </div>
                )}
                {orderTicket.customer?.contactWay && (
                  <div>
                    <span>{t('cart.ticketContact')}</span>
                    <strong>{t(`cart.${orderTicket.customer.contactWay}`)}</strong>
                  </div>
                )}
                <div>
                  <span>{t('cart.ticketCity')}</span>
                  <strong>{t(`cart.cities.${orderTicket.city}.name`)}</strong>
                </div>
                {orderTicket.customer?.address && (
                  <div className="vera-cart-ticket__address-row">
                    <span>{t('cart.ticketAddress')}</span>
                    <strong>{orderTicket.customer.address}</strong>
                  </div>
                )}
                <div>
                  <span>{t('cart.ticketPayment')}</span>
                  <strong>{t(`cart.payments.${orderTicket.payment}.name`)}</strong>
                </div>
                <div>
                  <span>{t('cart.total')}</span>
                  <strong>{formatPrice(orderTicket.grandTotal)}</strong>
                </div>
              </div>

              <div className="vera-cart-ticket__items">
                <span className="vera-cart-ticket__items-title">
                  {t('cart.ticketItems')}
                </span>
                {orderTicket.items.map((entry) => (
                  <div key={entry.key} className="vera-cart-ticket__item-row">
                    <span>
                      {entry.quantity}× {localize(entry.name || entry.product?.name)} ({entry.size})
                    </span>
                    <strong>
                      {formatPrice((entry.price ?? entry.product?.price ?? 0) * entry.quantity)}
                    </strong>
                  </div>
                ))}
              </div>

              <div className="vera-cart-ticket__actions">
                <button
                  type="button"
                  className="vera-cart-ticket__orders-btn"
                  onClick={handleViewSavedOrders}
                >
                  <Package size={16} />
                  <span>{t('cart.viewMyOrders')}</span>
                </button>

                <button
                  type="button"
                  className="vera-cart-ticket__continue"
                  onClick={dismissTicket}
                >
                  {t('cart.continueShopping')}
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="vera-cart-empty">
              <div className="vera-cart-empty__icon">
                <ShoppingBag size={36} />
              </div>
              <h3>{t('cart.emptyTitle')}</h3>
              <p>{t('cart.emptySub')}</p>
            </div>
          ) : step === 'form' ? (
            <form
              id="vera-checkout-form"
              className="vera-cart-form"
              onSubmit={handleSubmitOrder}
              noValidate
            >
              <div className="vera-cart-form__top-row">
                <button
                  type="button"
                  className="vera-cart-form__back-btn"
                  onClick={() => {
                    setFormError(false);
                    setStep('bag');
                  }}
                >
                  {t('cart.backToBag')}
                </button>

                <span className="vera-cart-form__total-pill">
                  {formatPrice(grandTotal)}
                </span>
              </div>

              <p className="vera-cart-form__subtitle">{t('cart.formSubtitle')}</p>

              <label className="vera-cart-form__field">
                <span className="vera-cart-form__label">
                  <User size={14} />
                  <span>{t('cart.fullNameLabel')}</span>
                </span>
                <input
                  type="text"
                  className="vera-cart-form__input"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={t('cart.fullNamePlaceholder')}
                  required
                />
              </label>

              <label className="vera-cart-form__field">
                <span className="vera-cart-form__label">
                  <Phone size={14} />
                  <span>{t('cart.phoneLabel')}</span>
                </span>
                <input
                  type="tel"
                  dir="ltr"
                  className="vera-cart-form__input"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={t('cart.phonePlaceholder')}
                  required
                />
              </label>

              <label className="vera-cart-form__field">
                <span className="vera-cart-form__label">
                  <MapPin size={14} />
                  <span>{t('cart.addressLabel')}</span>
                </span>
                <textarea
                  rows={3}
                  className="vera-cart-form__textarea"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder={t('cart.addressPlaceholder')}
                  required
                />
              </label>

              <div className="vera-cart-form__field">
                <span className="vera-cart-form__label">
                  <MessageCircle size={14} />
                  <span>{t('cart.contactWayLabel')}</span>
                </span>
                <div className="vera-cart-form__contact-grid">
                  {CONTACT_WAYS.map((way) => (
                    <button
                      key={way}
                      type="button"
                      className="vera-cart-form__contact-btn"
                      data-active={contactWay === way}
                      onClick={() => setContactWay(way)}
                    >
                      <MessageCircle size={15} />
                      <span>{t(`cart.${way}`)}</span>
                    </button>
                  ))}
                </div>
              </div>

              {formError && (
                <div className="vera-cart-form__error" role="alert">
                  {t('cart.validationError')}
                </div>
              )}
            </form>
          ) : (
            <>
              <div className="vera-cart-items">
                {items.map((entry) => (
                  <div key={entry.key} className="vera-cart-item">
                    <img
                      src={entry.product.image}
                      alt={localize(entry.product.name)}
                      className="vera-cart-item__img"
                      loading="lazy"
                      decoding="async"
                    />

                    <div className="vera-cart-item__info">
                      <div className="vera-cart-item__top">
                        <h4 className="vera-cart-item__name">
                          {localize(entry.product.name)}
                        </h4>
                        <button
                          type="button"
                          className="vera-cart-item__remove"
                          onClick={() => removeItem(entry.key)}
                          aria-label={t('cart.remove')}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      <div className="vera-cart-item__variants">
                        <span className="vera-cart-item__variant-chip">
                          <span
                            className="vera-cart-item__color-dot"
                            data-swatch={entry.color}
                          />
                          <span>{t(`colors.${entry.color}`)}</span>
                        </span>
                        <span className="vera-cart-item__variant-chip">
                          {t('cart.size')}: {entry.size}
                        </span>
                      </div>

                      <div className="vera-cart-item__bottom">
                        <div className="vera-cart-item__qty">
                          <button
                            type="button"
                            onClick={() => updateQuantity(entry.key, -1)}
                            aria-label="Decrease"
                          >
                            <Minus size={14} />
                          </button>
                          <span>{entry.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(entry.key, 1)}
                            aria-label="Increase"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <strong className="vera-cart-item__price">
                          {formatPrice(entry.product.price * entry.quantity)}
                        </strong>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="vera-cart-section">
                <h3 className="vera-cart-section__title">
                  <MapPin size={16} />
                  <span>{t('cart.cityTitle')}</span>
                </h3>

                <div className="vera-cart-cities">
                  {DELIVERY_CITIES.map((city) => (
                    <button
                      key={city.id}
                      type="button"
                      className="vera-cart-city-btn"
                      data-active={selectedCity === city.id}
                      onClick={() => setSelectedCity(city.id)}
                    >
                      <strong>{t(`cart.cities.${city.id}.name`)}</strong>
                      <span>{t(`cart.cities.${city.id}.feeText`)}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="vera-cart-section">
                <h3 className="vera-cart-section__title">
                  <CreditCard size={16} />
                  <span>{t('cart.paymentTitle')}</span>
                </h3>

                <div className="vera-cart-payments">
                  {PAYMENT_METHODS.map((method) => (
                    <button
                      key={method}
                      type="button"
                      className="vera-cart-payment-btn"
                      data-active={selectedPayment === method}
                      onClick={() => setSelectedPayment(method)}
                    >
                      <strong>{t(`cart.payments.${method}.name`)}</strong>
                      <span>{t(`cart.payments.${method}.sub`)}</span>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {!orderTicket && items.length > 0 && (
          <div className="vera-cart-drawer__footer">
            <div className="vera-cart-summary">
              <div className="vera-cart-summary__row">
                <span>{t('cart.subtotal')}</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
              <div className="vera-cart-summary__row">
                <span className="vera-cart-summary__delivery">
                  <Truck size={15} />
                  <span>{t('cart.deliveryFee')}</span>
                </span>
                <strong>{formatPrice(deliveryFee)}</strong>
              </div>
              <div className="vera-cart-summary__total">
                <span>{t('cart.total')}</span>
                <strong>{formatPrice(grandTotal)}</strong>
              </div>
            </div>

            {step === 'form' ? (
              <button
                type="submit"
                form="vera-checkout-form"
                className="vera-cart-checkout-btn"
              >
                <span>{t('cart.confirmOrder')}</span>
              </button>
            ) : (
              <button
                type="button"
                className="vera-cart-checkout-btn"
                onClick={handleProceedToForm}
              >
                <span>{t('cart.proceedToForm')}</span>
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
