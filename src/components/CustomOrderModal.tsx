import { useState, type FormEvent } from 'react';
import { CheckCircle2, X } from 'lucide-react';

interface CustomOrderModalProps {
  open: boolean;
  onClose: () => void;
}

export function CustomOrderModal({ open, onClose }: CustomOrderModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [flavor, setFlavor] = useState('Belgian Chocolate Truffle');
  const [weight, setWeight] = useState('1.5 kg');
  const [eventDate, setEventDate] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.trim().length < 8 || !eventDate) {
      setError('Please complete your name, phone number, and celebration date.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Custom cake order request"
    >
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-[1px]"
        onClick={handleClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-lg bg-white shadow-2xl overflow-hidden">
        <div className="bg-[#2B2825] text-white px-6 py-5 flex items-center justify-between">
          <div>
            <p className="font-script text-lg text-[#E88F2A] leading-none">Bespoke Studio</p>
            <h2 className="font-display text-2xl uppercase tracking-wider mt-1">
              Request Custom Cake
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close custom order form"
            className="h-9 w-9 flex items-center justify-center text-white/80 hover:text-[#E88F2A] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="text-center py-6">
              <div className="h-14 w-14 mx-auto bg-[#FAF3EB] border border-[#E88F2A] flex items-center justify-center text-[#E88F2A] mb-4">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="font-display text-2xl font-bold uppercase text-[#2B2825]">
                Request Received
              </h3>
              <p className="mt-3 text-sm text-[#5C544C] leading-relaxed">
                Chef Rohan’s studio will call you on{' '}
                <span className="font-medium text-[#2B2825] tabular-nums">{phone}</span> within 2
                hours with your {weight} {flavor} quote and 30% seasonal discount.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-7 bg-[#E88F2A] hover:bg-[#D17A1A] text-white font-display font-semibold uppercase tracking-wider text-sm px-8 py-3 cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="custom-name" className="block text-xs font-semibold uppercase tracking-wider text-[#2B2825] mb-1">
                    Your Name
                  </label>
                  <input
                    id="custom-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Priya Ramesh"
                    className="w-full border border-[#EADCCB] px-3.5 py-2.5 text-sm focus:outline-2 focus:outline-[#E88F2A]"
                  />
                </div>
                <div>
                  <label htmlFor="custom-phone" className="block text-xs font-semibold uppercase tracking-wider text-[#2B2825] mb-1">
                    Phone Number
                  </label>
                  <input
                    id="custom-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98400 00000"
                    className="w-full border border-[#EADCCB] px-3.5 py-2.5 text-sm focus:outline-2 focus:outline-[#E88F2A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="custom-flavor" className="block text-xs font-semibold uppercase tracking-wider text-[#2B2825] mb-1">
                    Cake Flavor
                  </label>
                  <select
                    id="custom-flavor"
                    value={flavor}
                    onChange={(e) => setFlavor(e.target.value)}
                    className="w-full border border-[#EADCCB] px-3 py-2.5 text-sm bg-white focus:outline-2 focus:outline-[#E88F2A]"
                  >
                    <option>Belgian Chocolate Truffle</option>
                    <option>Cookies &amp; Cream Crunch</option>
                    <option>Red Velvet Cream Cheese</option>
                    <option>Ivory Vanilla Rose (Eggless)</option>
                    <option>Royal Pistachio Cardamom</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="custom-weight" className="block text-xs font-semibold uppercase tracking-wider text-[#2B2825] mb-1">
                    Weight / Size
                  </label>
                  <select
                    id="custom-weight"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="w-full border border-[#EADCCB] px-3 py-2.5 text-sm bg-white focus:outline-2 focus:outline-[#E88F2A]"
                  >
                    <option>1 kg</option>
                    <option>1.5 kg</option>
                    <option>2 kg (2 Tiers)</option>
                    <option>3 kg+ (Wedding Tier)</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="custom-date" className="block text-xs font-semibold uppercase tracking-wider text-[#2B2825] mb-1">
                  Celebration Date
                </label>
                <input
                  id="custom-date"
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full border border-[#EADCCB] px-3.5 py-2.5 text-sm focus:outline-2 focus:outline-[#E88F2A]"
                />
              </div>

              <div>
                <label htmlFor="custom-message" className="block text-xs font-semibold uppercase tracking-wider text-[#2B2825] mb-1">
                  Theme Notes / Cake Message
                </label>
                <textarea
                  id="custom-message"
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="E.g. Happy Birthday Ananya, eggless, pastel gold theme"
                  className="w-full border border-[#EADCCB] px-3.5 py-2.5 text-sm focus:outline-2 focus:outline-[#E88F2A] resize-none"
                />
              </div>

              {error && (
                <p className="text-xs text-red-600" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full bakery-frame-subtle bg-[#E88F2A] hover:bg-[#D17A1A] text-white font-display font-semibold uppercase tracking-wider text-sm py-3.5 transition-colors cursor-pointer"
              >
                Request Quote &amp; Claim 30% Off
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
