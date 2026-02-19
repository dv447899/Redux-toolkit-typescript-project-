import { useState, type FormEvent } from 'react';
import type { Product } from '../../types/product';
import type { RecipientDetails } from '../../types/order';

const COUNTRIES = ['United States', 'Canada', 'United Kingdom', 'India', 'Australia', 'Germany', 'France', 'Other'];

interface SendConnectModalProps {
  onClose: () => void;
  onConfirm: (details: RecipientDetails) => void;
  selectedProduct: Product | null;
}

const defaultForm: RecipientDetails = {
  email: '',
  name: '',
  company: '',
  addressLine1: '',
  addressLine2: '',
  country: '',
  zipCode: '',
  city: '',
  state: '',
};

type FormErrors = Partial<Record<keyof RecipientDetails, string>>;

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export default function SendConnectModal({
  onClose,
  onConfirm,
  selectedProduct,
}: SendConnectModalProps): React.JSX.Element {
  const [form, setForm] = useState<RecipientDetails>(defaultForm);
  const [errors, setErrors] = useState<FormErrors>({});

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!form.email.trim()) next.email = 'Recipient email is required';
    else if (!isValidEmail(form.email)) next.email = 'Enter a valid email address';
    if (!form.name.trim()) next.name = 'Recipient name is required';
    if (!form.addressLine1.trim()) next.addressLine1 = 'Address line 1 is required';
    if (!form.country.trim()) next.country = 'Country is required';
    if (!form.zipCode.trim()) next.zipCode = 'Zip code is required';
    if (!form.city.trim()) next.city = 'City is required';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onConfirm({
      ...form,
      company: form.company?.trim() || undefined,
      addressLine2: form.addressLine2?.trim() || undefined,
      state: form.state?.trim() || undefined,
    });
    onClose();
  };

  const update = (key: keyof RecipientDetails, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const IconBack = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </svg>
  );

  return (
    <div className="modal-overlay send-gift-overlay" role="dialog" aria-modal="true" aria-labelledby="send-gift-title">
      <p id="send-gift-title" className="send-gift-page-title">Recipient Details</p>

      <div className="send-gift-modal">
        <div className="send-gift-modal__head">
          <div>
            <h2 className="send-gift-modal__title">Send Gift</h2>
            <p className="send-gift-modal__subtitle">
              Send a gift instantly to your recipient through filling out the details in the connect.
            </p>
          </div>
          <button type="button" className="send-gift-modal__close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="send-gift-modal__body">
          <div className="send-gift-modal__cols">
            <aside className="send-gift-selected">
              <h3 className="send-gift-selected__title">Selected Item</h3>
              <div className="send-gift-selected__card">
                <div className="send-gift-selected__image">
                  {selectedProduct?.imageUrl || selectedProduct?.imageUrls?.[0] ? (
                    <img src={selectedProduct.imageUrl || selectedProduct.imageUrls?.[0]} alt="" />
                  ) : (
                    <span className="send-gift-selected__placeholder" aria-hidden />
                  )}
                </div>
                <p className="send-gift-selected__name">{selectedProduct?.name ?? 'Product Name'}</p>
                <p className="send-gift-selected__price">
                  ${selectedProduct ? selectedProduct.price.toFixed(2) : '23'}
                </p>
              </div>
            </aside>

            <div className="send-gift-form">
              <section className="send-gift-form__section">
                <h4 className="send-gift-form__heading">Recipient Details</h4>
                <div className="send-gift-form__row">
                  <label className="send-gift-form__label send-gift-form__label--half">
                    <span className="send-gift-form__label-text">Recipient Email <span className="send-gift-form__required">*</span></span>
                    <input
                      type="email"
                      placeholder="Enter Email"
                      value={form.email}
                      onChange={(e) => update('email', e.target.value)}
                      className={errors.email ? 'send-gift-form__input--error' : ''}
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && <span className="send-gift-form__error">{errors.email}</span>}
                  </label>
                  <label className="send-gift-form__label send-gift-form__label--half">
                    <span className="send-gift-form__label-text">Recipient Name <span className="send-gift-form__required">*</span></span>
                    <input
                      type="text"
                      placeholder="Enter Name"
                      value={form.name}
                      onChange={(e) => update('name', e.target.value)}
                      className={errors.name ? 'send-gift-form__input--error' : ''}
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && <span className="send-gift-form__error">{errors.name}</span>}
                  </label>
                </div>
                <label className="send-gift-form__label">
                  <span className="send-gift-form__label-text">Recipient Company</span>
                  <input
                    type="text"
                    placeholder="Enter Company"
                    value={form.company ?? ''}
                    onChange={(e) => update('company', e.target.value)}
                  />
                </label>
              </section>

              <section className="send-gift-form__section">
                <h4 className="send-gift-form__heading">Address Details</h4>
                <div className="send-gift-form__row">
                  <label className="send-gift-form__label send-gift-form__label--half">
                    <span className="send-gift-form__label-text">Address Line 1 <span className="send-gift-form__required">*</span></span>
                    <input
                      type="text"
                      placeholder="Enter Address"
                      value={form.addressLine1}
                      onChange={(e) => update('addressLine1', e.target.value)}
                      className={errors.addressLine1 ? 'send-gift-form__input--error' : ''}
                      aria-invalid={!!errors.addressLine1}
                    />
                    {errors.addressLine1 && <span className="send-gift-form__error">{errors.addressLine1}</span>}
                  </label>
                  <label className="send-gift-form__label send-gift-form__label--half">
                    <span className="send-gift-form__label-text">Address Line 2</span>
                    <input
                      type="text"
                      placeholder="Enter Address"
                      value={form.addressLine2 ?? ''}
                      onChange={(e) => update('addressLine2', e.target.value)}
                    />
                  </label>
                </div>
                <div className="send-gift-form__row">
                  <label className="send-gift-form__label send-gift-form__label--half">
                    <span className="send-gift-form__label-text">Country <span className="send-gift-form__required">*</span></span>
                    <select
                      value={form.country}
                      onChange={(e) => update('country', e.target.value)}
                      className={errors.country ? 'send-gift-form__input--error' : ''}
                      aria-invalid={!!errors.country}
                    >
                      <option value="">Country Name</option>
                      {COUNTRIES.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                    {errors.country && <span className="send-gift-form__error">{errors.country}</span>}
                  </label>
                  <label className="send-gift-form__label send-gift-form__label--half">
                    <span className="send-gift-form__label-text">Zip Code <span className="send-gift-form__required">*</span></span>
                    <input
                      type="text"
                      placeholder="Enter Code"
                      value={form.zipCode}
                      onChange={(e) => update('zipCode', e.target.value)}
                      className={errors.zipCode ? 'send-gift-form__input--error' : ''}
                      aria-invalid={!!errors.zipCode}
                    />
                    {errors.zipCode && <span className="send-gift-form__error">{errors.zipCode}</span>}
                  </label>
                </div>
                <div className="send-gift-form__row">
                  <label className="send-gift-form__label send-gift-form__label--half">
                    <span className="send-gift-form__label-text">City <span className="send-gift-form__required">*</span></span>
                    <input
                      type="text"
                      placeholder="City Name"
                      value={form.city}
                      onChange={(e) => update('city', e.target.value)}
                      className={errors.city ? 'send-gift-form__input--error' : ''}
                      aria-invalid={!!errors.city}
                    />
                    {errors.city && <span className="send-gift-form__error">{errors.city}</span>}
                  </label>
                  <label className="send-gift-form__label send-gift-form__label--half">
                    <span className="send-gift-form__label-text">State</span>
                    <input
                      type="text"
                      placeholder="State Name"
                      value={form.state ?? ''}
                      onChange={(e) => update('state', e.target.value)}
                    />
                  </label>
                </div>
              </section>
            </div>
          </div>

          <div className="send-gift-modal__actions">
            <button type="button" className="send-gift-btn send-gift-btn--back" onClick={onClose}>
              <IconBack />
              Back
            </button>
            <button type="submit" className="send-gift-btn send-gift-btn--primary">
              Confirm Order
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
