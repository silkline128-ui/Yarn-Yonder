import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { FormEvent, useEffect, useMemo, useState } from 'react';
import { CartItem, CheckoutFormState, Currency, PaymentMethod } from '../types';
import { formatMoney } from '../utils/currency';
import { buildOrderMessage, buildWhatsAppUrl, generateOrderRef } from '../utils/whatsapp';

type DrawerStep = 'bag' | 'checkout' | 'ready';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  currency: Currency;
  onChangeCurrency: (currency: Currency) => void;
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearBag: () => void;
}

const INITIAL_FORM: CheckoutFormState = {
  fullName: '',
  cityAndCountry: '',
  paymentMethod: PaymentMethod.CashOnDelivery,
  notes: '',
};

export function CartDrawer({
  isOpen,
  items,
  currency,
  onChangeCurrency,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('bag');
  const [form, setForm] = useState<CheckoutFormState>(INITIAL_FORM);
  const [formError, setFormError] = useState<string>('');
  const [orderRef, setOrderRef] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (items.length === 0 && step !== 'bag') {
      setStep('bag');
    }
  }, [items.length, step]);

  const totalUsd = useMemo(
    () => items.reduce((sum, item) => sum + item.unitUsd * item.quantity, 0),
    [items],
  );
  const totalPkr = useMemo(
    () => items.reduce((sum, item) => sum + item.unitPkr * item.quantity, 0),
    [items],
  );

  const primaryTotal =
    currency === Currency.PKR
      ? formatMoney(totalPkr, Currency.PKR)
      : formatMoney(totalUsd, Currency.USD);
  const secondaryTotal =
    currency === Currency.PKR
      ? formatMoney(totalUsd, Currency.USD)
      : formatMoney(totalPkr, Currency.PKR);

  const orderMessage = useMemo(() => {
    if (!orderRef || items.length === 0) return '';
    return buildOrderMessage({ orderRef, items, currency, customer: form });
  }, [orderRef, items, currency, form]);

  const whatsAppUrl = useMemo(() => buildWhatsAppUrl(orderMessage), [orderMessage]);

  if (!isOpen) return null;

  const handleCheckoutSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!form.fullName.trim()) {
      setFormError('Please enter your full name so the studio can label your order.');
      return;
    }
    if (!form.cityAndCountry.trim()) {
      setFormError('Please enter your city and country for shipping estimation.');
      return;
    }
    setFormError('');
    setOrderRef(generateOrderRef());
    setCopied(false);
    setStep('ready');
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(orderMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1F2421]/45 backdrop-blur-[2px] animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag and WhatsApp checkout"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md h-full bg-[#FFFFFF] border-l border-[#E2E6E3] shadow-2xl flex flex-col animate-drawer-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#E2E6E3] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            {step !== 'bag' && (
              <button
                type="button"
                onClick={() => setStep(step === 'ready' ? 'checkout' : 'bag')}
                aria-label="Go back"
                className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#1F2421] hover:bg-[#EFF2F0] transition-colors shrink-0"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
            <h2 className="font-display text-xl font-medium text-[#1F2421] truncate">
              {step === 'bag' && 'Shopping Bag'}
              {step === 'checkout' && 'Checkout Details'}
              {step === 'ready' && `Order #${orderRef}`}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="w-10 h-10 inline-flex items-center justify-center rounded-md text-[#1F2421] hover:bg-[#EFF2F0] transition-colors shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="px-6 py-3 bg-[#F7F8F7] border-b border-[#E2E6E3] flex items-center justify-between gap-3">
          <span className="text-xs text-[#5B645F]">Display &amp; checkout currency</span>
          <div
            role="group"
            aria-label="Select bag currency"
            className="inline-flex p-0.5 rounded-md bg-[#EFF2F0] border border-[#E2E6E3]"
          >
            {[Currency.PKR, Currency.USD].map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => onChangeCurrency(code)}
                className={`px-3 py-1 text-xs font-semibold rounded transition-colors whitespace-nowrap ${
                  currency === code
                    ? 'bg-[#FFFFFF] text-[#1F2421] shadow-xs'
                    : 'text-[#5B645F] hover:text-[#1F2421]'
                }`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-8 text-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-[#EFF2F0] flex items-center justify-center text-[#5B645F]">
              <ShoppingBag className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <h3 className="font-display text-lg font-medium text-[#1F2421]">
                Your bag is empty
              </h3>
              <p className="text-sm text-[#5B645F] leading-relaxed">
                Explore handmade bouquets, bags, keychains, home decor, or winter pieces to start an order.
              </p>
            </div>
            <a
              href="#shop"
              onClick={onClose}
              className="mt-2 inline-flex items-center justify-center min-h-[42px] px-5 py-2.5 text-sm font-semibold text-white bg-[#355C68] hover:bg-[#284751] rounded-md transition-colors"
            >
              Browse Collection
            </a>
          </div>
        ) : step === 'bag' ? (
          <>
            <ul className="flex-1 overflow-y-auto divide-y divide-[#E2E6E3] px-6">
              {items.map((item) => {
                const linePrice =
                  currency === Currency.PKR
                    ? formatMoney(item.unitPkr * item.quantity, Currency.PKR)
                    : formatMoney(item.unitUsd * item.quantity, Currency.USD);
                return (
                  <li key={item.key} className="py-5 flex gap-4">
                    <div className="w-20 h-20 rounded-md overflow-hidden bg-[#EFF2F0] shrink-0 border border-[#E2E6E3]">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full p-2.5 flex flex-col justify-between">
                          <span className="text-[10px] font-medium text-[#5B645F]">
                            {item.category}
                          </span>
                          <div className="flex gap-1">
                            {(item.specSwatches || [item.selectedColorway]).slice(0, 3).map((sw) => (
                              <span
                                key={sw.name}
                                className="h-3 flex-1 rounded-xs border border-[#1F2421]/10"
                                style={{ backgroundColor: sw.hex }}
                              />
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col gap-2">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="text-sm font-semibold text-[#1F2421] leading-snug">
                            {item.title}
                          </h3>
                          <p className="text-xs text-[#5B645F] mt-0.5">
                            {item.selectedColorway.name} · {item.selectedOption}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`Remove ${item.title}`}
                          className="p-1.5 text-[#5B645F] hover:text-[#1F2421] transition-colors shrink-0"
                        >
                          <Trash2 className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-auto flex items-center justify-between gap-3">
                        <div className="inline-flex items-center border border-[#E2E6E3] rounded-md">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            aria-label={`Decrease quantity of ${item.title}`}
                            className="w-8 h-8 inline-flex items-center justify-center text-[#1F2421] hover:bg-[#EFF2F0] transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <span className="w-8 text-center text-xs font-semibold tabular-nums text-[#1F2421]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            aria-label={`Increase quantity of ${item.title}`}
                            className="w-8 h-8 inline-flex items-center justify-center text-[#1F2421] hover:bg-[#EFF2F0] transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold text-[#1F2421] tabular-nums">
                          {linePrice}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="p-6 border-t border-[#E2E6E3] bg-[#F7F8F7] space-y-4">
              <div className="space-y-1">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm font-medium text-[#5B645F]">Estimated Subtotal</span>
                  <span className="text-lg font-semibold text-[#1F2421] tabular-nums">
                    {primaryTotal}
                  </span>
                </div>
                <p className="text-xs text-[#5B645F] text-right tabular-nums">
                  approx. {secondaryTotal} · Shipping confirmed in WhatsApp
                </p>
              </div>

              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full inline-flex items-center justify-center min-h-[46px] px-5 py-3 text-sm font-semibold text-white bg-[#355C68] hover:bg-[#284751] rounded-md transition-colors"
              >
                Proceed to Secure WhatsApp Checkout
              </button>
            </div>
          </>
        ) : step === 'checkout' ? (
          <form onSubmit={handleCheckoutSubmit} className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              <p className="text-xs text-[#5B645F] leading-relaxed">
                Enter your delivery details to prepare an itemized order message. You will confirm
                final shipping and complete payment securely in WhatsApp chat.
              </p>

              <div className="space-y-1.5">
                <label htmlFor="yy-name" className="block text-xs font-semibold text-[#1F2421]">
                  Full Name
                </label>
                <input
                  id="yy-name"
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="e.g. Ayesha Siddiqui"
                  className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-[#FFFFFF] border border-[#E2E6E3] rounded-md text-[#1F2421] placeholder:text-[#5B645F]/60 focus:border-[#355C68] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="yy-city" className="block text-xs font-semibold text-[#1F2421]">
                  City &amp; Country
                </label>
                <input
                  id="yy-city"
                  type="text"
                  required
                  value={form.cityAndCountry}
                  onChange={(e) => setForm({ ...form, cityAndCountry: e.target.value })}
                  placeholder="e.g. Lahore, Pakistan or London, UK"
                  className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-[#FFFFFF] border border-[#E2E6E3] rounded-md text-[#1F2421] placeholder:text-[#5B645F]/60 focus:border-[#355C68] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="yy-payment" className="block text-xs font-semibold text-[#1F2421]">
                  Preferred Payment Method
                </label>
                <select
                  id="yy-payment"
                  value={form.paymentMethod}
                  onChange={(e) =>
                    setForm({ ...form, paymentMethod: e.target.value as PaymentMethod })
                  }
                  className="w-full min-h-[42px] px-3.5 py-2 text-sm bg-[#FFFFFF] border border-[#E2E6E3] rounded-md text-[#1F2421] focus:border-[#355C68] focus:outline-none"
                >
                  {Object.values(PaymentMethod).map((method) => (
                    <option key={method} value={method}>
                      {method}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="yy-notes" className="block text-xs font-semibold text-[#1F2421]">
                  Custom Sizing or Gift Notes (Optional)
                </label>
                <textarea
                  id="yy-notes"
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Preferred sleeve length, gift wrap note, or delivery timing..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#E2E6E3] rounded-md text-[#1F2421] placeholder:text-[#5B645F]/60 focus:border-[#355C68] focus:outline-none resize-none"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs font-medium text-[#8B3A2B]">
                  {formError}
                </p>
              )}
            </div>

            <div className="p-6 border-t border-[#E2E6E3] bg-[#F7F8F7] space-y-3">
              <div className="flex items-baseline justify-between text-sm">
                <span className="text-[#5B645F]">Order Total</span>
                <span className="font-semibold text-[#1F2421] tabular-nums">{primaryTotal}</span>
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center min-h-[46px] px-5 py-3 text-sm font-semibold text-white bg-[#355C68] hover:bg-[#284751] rounded-md transition-colors"
              >
                Review WhatsApp Order
              </button>
            </div>
          </form>
        ) : (
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-[#355C68]">Ready to send</p>
                <h3 className="font-display text-2xl font-medium text-[#1F2421]">
                  Complete your purchase in WhatsApp
                </h3>
                <p className="text-sm text-[#5B645F] leading-relaxed">
                  Click below to open WhatsApp with your itemized order message pre-filled for{' '}
                  <span className="font-medium text-[#1F2421]">Yarn &amp; Yonder</span>.
                </p>
              </div>

              <pre className="p-4 rounded-md bg-[#F7F8F7] border border-[#E2E6E3] text-xs leading-relaxed text-[#1F2421] whitespace-pre-wrap font-sans">
                {orderMessage}
              </pre>
            </div>

            <div className="p-6 border-t border-[#E2E6E3] bg-[#F7F8F7] space-y-2.5">
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 text-sm font-semibold text-white bg-[#355C68] hover:bg-[#284751] rounded-md transition-colors"
              >
                <span>Order Now via WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyMessage}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 text-xs font-semibold text-[#1F2421] bg-[#FFFFFF] border border-[#E2E6E3] hover:border-[#355C68] rounded-md transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#355C68]" aria-hidden="true" />
                    <span>Order Message Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Order Message</span>
                  </>
                )}
              </button>

              <div className="pt-1 flex items-center justify-between text-xs text-[#5B645F]">
                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="hover:text-[#1F2421] underline underline-offset-4"
                >
                  Edit details
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClearBag();
                    setForm(INITIAL_FORM);
                    setStep('bag');
                    onClose();
                  }}
                  className="hover:text-[#1F2421] underline underline-offset-4"
                >
                  Clear bag
                </button>
              </div>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
