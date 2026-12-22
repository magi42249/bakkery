import { useState, type FormEvent } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { CartItem, SHOP_CONTACT, formatINR } from '../data/bakeryData';
import { SafeImage } from './SafeImage';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);

  if (!open) return null;

  const subtotal = items.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0);
  const deliveryFee = subtotal === 0 || subtotal >= SHOP_CONTACT.freeDeliveryAbove ? 0 : 90;
  const total = subtotal + deliveryFee;

  const handleCheckout = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || phone.trim().length < 8 || !address.trim()) {
      setError('Please enter your name, valid phone number, and delivery address.');
      return;
    }
    const orderNum = `CZ-${Math.floor(4000 + Math.random() * 5900)}`;
    setConfirmedOrderId(orderNum);
    setError('');
    onClearCart();
  };

  const handleClose = () => {
    setConfirmedOrderId(null);
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Order bag"
    >
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-[1px]"
        onClick={handleClose}
        aria-hidden="true"
      />

      <aside className="relative z-10 w-full max-w-md bg-white h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="bg-[#2B2825] text-white px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#E88F2A]" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold uppercase tracking-wider">
              Your Order Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close order bag"
            className="h-9 w-9 flex items-center justify-center text-white/80 hover:text-[#E88F2A] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {confirmedOrderId ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-8">
              <div className="h-16 w-16 bg-[#FAF3EB] border border-[#E88F2A] flex items-center justify-center text-[#E88F2A] mb-5">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <h3 className="font-display text-2xl font-bold uppercase text-[#2B2825]">
                Order Confirmed
              </h3>
              <p className="mt-2 text-sm text-[#5C544C]">
                Reference <span className="font-semibold text-[#2B2825] tabular-nums">#{confirmedOrderId}</span>
              </p>
              <p className="mt-4 text-sm text-[#5C544C] max-w-xs leading-relaxed">
                Thank you, {customerName}! Our bakery team will confirm your delivery slot on{' '}
                <span className="font-medium text-[#2B2825] tabular-nums">{phone}</span> shortly.
                Cash or UPI on delivery accepted.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-8 bg-[#E88F2A] hover:bg-[#D17A1A] text-white font-display font-semibold uppercase tracking-wider text-sm px-8 py-3 cursor-pointer"
              >
                Continue Browsing
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="h-12 w-12 text-[#EADCCB] mb-4" aria-hidden="true" />
              <p className="font-display text-xl uppercase text-[#2B2825]">Your bag is empty</p>
              <p className="mt-2 text-sm text-[#5C544C] max-w-xs">
                Browse our Birthday, Wedding, or Custom cakes to start your order.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-6 bg-[#E88F2A] hover:bg-[#D17A1A] text-white font-display font-semibold uppercase tracking-wider text-sm px-7 py-3 cursor-pointer"
              >
                Explore Menu
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Free delivery progress */}
              <div className="bg-[#FAF3EB] border border-[#EADCCB] px-4 py-3 text-xs text-[#5C544C]">
                {subtotal >= SHOP_CONTACT.freeDeliveryAbove ? (
                  <span className="font-medium text-[#2B2825]">
                    Free chilled delivery unlocked on this order.
                  </span>
                ) : (
                  <span>
                    Add{' '}
                    <strong className="text-[#2B2825] tabular-nums">
                      {formatINR(SHOP_CONTACT.freeDeliveryAbove - subtotal)}
                    </strong>{' '}
                    more for free chilled delivery.
                  </span>
                )}
              </div>

              {/* Cart Items */}
              <ul className="divide-y divide-[#EADCCB]">
                {items.map(({ item, quantity }) => (
                  <li key={item.id} className="py-4 flex gap-4">
                    <div className="h-20 w-20 shrink-0 overflow-hidden bg-[#FAF3EB]">
                      <SafeImage
                        src={item.image}
                        alt={item.name}
                        fallbackLabel={item.name}
                        className={`w-full h-full object-cover ${item.imagePosition ?? 'object-center'}`}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-base font-semibold uppercase text-[#2B2825] leading-tight">
                          {item.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#8C7B6B] hover:text-red-600 transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="text-xs text-[#8C7B6B] mt-0.5">{item.weight}</p>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#EADCCB]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="h-7 w-7 flex items-center justify-center hover:bg-[#FAF3EB] cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-8 text-center text-sm font-medium tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="h-7 w-7 flex items-center justify-center hover:bg-[#FAF3EB] cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <span className="font-display text-base font-bold text-[#2B2825] tabular-nums">
                          {formatINR(item.price * quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Totals */}
              <div className="border-t border-[#EADCCB] pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-[#5C544C]">
                  <span>Subtotal</span>
                  <span className="tabular-nums">{formatINR(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#5C544C]">
                  <span>Chilled Delivery</span>
                  <span className="tabular-nums">
                    {deliveryFee === 0 ? 'Free' : formatINR(deliveryFee)}
                  </span>
                </div>
                <div className="flex justify-between font-display text-lg font-bold uppercase text-[#2B2825] pt-2 border-t border-[#EADCCB]">
                  <span>Total</span>
                  <span className="tabular-nums">{formatINR(total)}</span>
                </div>
              </div>

              {/* Delivery Form */}
              <form onSubmit={handleCheckout} className="space-y-3 pt-2">
                <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#2B2825]">
                  Delivery Details (Cash / UPI on Delivery)
                </h3>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Full Name"
                  className="w-full border border-[#EADCCB] px-3.5 py-2.5 text-sm focus:outline-2 focus:outline-[#E88F2A]"
                />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Mobile Number"
                  className="w-full border border-[#EADCCB] px-3.5 py-2.5 text-sm focus:outline-2 focus:outline-[#E88F2A]"
                />
                <textarea
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Street Address & Landmark"
                  className="w-full border border-[#EADCCB] px-3.5 py-2.5 text-sm focus:outline-2 focus:outline-[#E88F2A] resize-none"
                />
                {error && (
                  <p className="text-xs text-red-600" role="alert">
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  className="w-full bakery-frame-subtle bg-[#E88F2A] hover:bg-[#D17A1A] text-white font-display font-semibold uppercase tracking-wider text-sm py-3.5 transition-colors cursor-pointer"
                >
                  Place Order · {formatINR(total)}
                </button>
              </form>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
