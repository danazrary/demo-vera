import { useEffect } from 'react';
import {
  CheckCircle2,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  RotateCcw,
  Truck,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  ORDER_STATUS_STEPS,
  getOrderStatus,
  useCart,
} from '../context/CartContext';
import './OrdersModal.scss';

export default function OrdersModal() {
  const { t, localize, formatPrice } = useLanguage();
  const { isOrdersOpen, closeOrders, orders, reorderFromOrder } = useCart();

  useEffect(() => {
    if (!isOrdersOpen) {
      delete document.body.dataset.ordersOpen;
      return undefined;
    }

    document.body.dataset.ordersOpen = 'true';
    const handleEsc = (event) => {
      if (event.key === 'Escape') closeOrders();
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      delete document.body.dataset.ordersOpen;
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isOrdersOpen, closeOrders]);

  if (!isOrdersOpen) return null;

  const formatDate = (iso) => {
    try {
      return new Intl.DateTimeFormat('en-GB', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }).format(new Date(iso));
    } catch {
      return iso;
    }
  };

  return (
    <div
      className="vera-orders-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="vera-orders-title"
      onClick={closeOrders}
    >
      <div className="vera-orders-modal" onClick={(e) => e.stopPropagation()}>
        <div className="vera-orders-modal__header">
          <div className="vera-orders-modal__title-wrap">
            <span className="vera-orders-modal__icon-badge" aria-hidden="true">
              <Package size={20} />
            </span>
            <div>
              <h2 id="vera-orders-title" className="vera-orders-modal__title">
                {t('orders.title')}
              </h2>
              <p className="vera-orders-modal__subtitle">{t('orders.subtitle')}</p>
            </div>
          </div>

          <button
            type="button"
            className="vera-orders-modal__close"
            onClick={closeOrders}
            aria-label={t('modal.close')}
          >
            <X size={20} />
          </button>
        </div>

        <div className="vera-orders-modal__body">
          {orders.length === 0 ? (
            <div className="vera-orders-empty">
              <div className="vera-orders-empty__icon">
                <Package size={38} />
              </div>
              <h3>{t('orders.emptyTitle')}</h3>
              <p>{t('orders.emptySub')}</p>
              <button
                type="button"
                className="vera-orders-empty__cta"
                onClick={closeOrders}
              >
                {t('orders.browseStore')}
              </button>
            </div>
          ) : (
            <div className="vera-orders-list">
              {orders.map((order) => {
                const currentStatus = getOrderStatus(order.createdAt);
                const activeIdx = ORDER_STATUS_STEPS.indexOf(currentStatus);
                const totalUnits = Array.isArray(order.items)
                  ? order.items.reduce((sum, item) => sum + (item.quantity || 1), 0)
                  : 0;

                return (
                  <article key={order.ticketId} className="vera-order-card">
                    <div className="vera-order-card__head">
                      <div className="vera-order-card__id-group">
                        <strong className="vera-order-card__ticket">
                          {order.ticketId}
                        </strong>
                        <span className="vera-order-card__date">
                          {formatDate(order.createdAt)}
                        </span>
                      </div>

                      <span
                        className="vera-order-card__status-pill"
                        data-status={currentStatus}
                      >
                        <Truck size={14} />
                        <span>{t(`orders.statuses.${currentStatus}`)}</span>
                      </span>
                    </div>

                    <div
                      className="vera-order-card__tracker"
                      role="group"
                      aria-label={t('orders.statusLabel')}
                    >
                      {ORDER_STATUS_STEPS.map((stepKey, idx) => {
                        const state =
                          idx < activeIdx
                            ? 'done'
                            : idx === activeIdx
                              ? 'active'
                              : 'pending';
                        return (
                          <div
                            key={stepKey}
                            className="vera-order-card__step"
                            data-state={state}
                          >
                            <span className="vera-order-card__step-dot">
                              {state !== 'pending' && <CheckCircle2 size={12} />}
                            </span>
                            <span className="vera-order-card__step-label">
                              {t(`orders.statuses.${stepKey}`)}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="vera-order-card__meta-grid">
                      {order.customer?.fullName && (
                        <div className="vera-order-card__meta-cell">
                          <span>{t('cart.ticketCustomer')}</span>
                          <strong>{order.customer.fullName}</strong>
                        </div>
                      )}
                      {order.customer?.phone && (
                        <div className="vera-order-card__meta-cell">
                          <span>{t('cart.ticketPhone')}</span>
                          <strong dir="ltr">{order.customer.phone}</strong>
                        </div>
                      )}
                      {order.customer?.contactWay && (
                        <div className="vera-order-card__meta-cell">
                          <span>{t('cart.ticketContact')}</span>
                          <strong>
                            <MessageCircle size={13} />
                            <span>{t(`cart.${order.customer.contactWay}`)}</span>
                          </strong>
                        </div>
                      )}
                      <div className="vera-order-card__meta-cell">
                        <span>{t('cart.ticketCity')}</span>
                        <strong>{t(`cart.cities.${order.city}.name`)}</strong>
                      </div>
                      {order.customer?.address && (
                        <div className="vera-order-card__meta-cell vera-order-card__meta-cell--wide">
                          <span>{t('cart.ticketAddress')}</span>
                          <strong>
                            <MapPin size={13} />
                            <span>{order.customer.address}</span>
                          </strong>
                        </div>
                      )}
                    </div>

                    <div className="vera-order-card__items">
                      {order.items?.map((entry) => (
                        <div key={entry.key} className="vera-order-card__item-row">
                          <img
                            src={entry.image}
                            alt={localize(entry.name)}
                            className="vera-order-card__item-img"
                            loading="lazy"
                            decoding="async"
                          />
                          <div className="vera-order-card__item-info">
                            <strong>{localize(entry.name)}</strong>
                            <div className="vera-order-card__item-sub">
                              <span
                                className="vera-order-card__color-dot"
                                data-swatch={entry.color}
                              />
                              <span>{t(`colors.${entry.color}`)}</span>
                              <span>•</span>
                              <span>{entry.size}</span>
                              <span>•</span>
                              <span>×{entry.quantity}</span>
                            </div>
                          </div>
                          <strong className="vera-order-card__item-price">
                            {formatPrice((entry.price || 0) * (entry.quantity || 1))}
                          </strong>
                        </div>
                      ))}
                    </div>

                    <div className="vera-order-card__footer">
                      <div className="vera-order-card__totals">
                        <span>
                          {t('orders.totalItems')}: {totalUnits}
                        </span>
                        <strong>{formatPrice(order.grandTotal)}</strong>
                      </div>

                      <div className="vera-order-card__actions">
                        <a
                          href="tel:075011112222"
                          className="vera-order-card__help-link"
                        >
                          <Phone size={14} />
                          <span dir="ltr">075011112222</span>
                        </a>

                        <button
                          type="button"
                          className="vera-order-card__reorder-btn"
                          onClick={() => reorderFromOrder(order)}
                        >
                          <RotateCcw size={14} />
                          <span>{t('orders.reorderBtn')}</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
