import { useState, useRef, useEffect, type FormEvent, type DragEvent } from 'react';
import type { ProductFormData, ProductStatus } from '../../types/product';

const MAX_FILE_SIZE_MB = 10;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

interface AddProductModalProps {
  onClose: () => void;
  onSubmit: (data: ProductFormData) => void;
}

const CATEGORIES = [
  { value: '', label: 'Select' },
  { value: 'Electronics', label: 'Electronics' },
  { value: 'Home', label: 'Home' },
  { value: 'Sports', label: 'Sports' },
  { value: 'Other', label: 'Other' },
];

const defaultForm = {
  name: '',
  description: '',
  category: '',
  processingTime: '',
  price: '',
  status: 'active' as ProductStatus,
  quantity: 0,
  imageFiles: [] as File[],
};

type FormErrors = Partial<Record<keyof typeof defaultForm, string>>;

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function AddProductModal({
  onClose,
  onSubmit,
}: AddProductModalProps): React.JSX.Element {
  const [form, setForm] = useState(defaultForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [dragActive, setDragActive] = useState(false);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const urls = form.imageFiles.map((f) => URL.createObjectURL(f));
    setPreviewUrls(urls);
    return () => urls.forEach((u) => URL.revokeObjectURL(u));
  }, [form.imageFiles]);

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Name is required';
    if (!form.description.trim()) next.description = 'Description is required';
    if (!form.category) next.category = 'Please select a category';
    if (!form.processingTime.trim()) next.processingTime = 'Processing time is required';
    const priceNum = Number.parseFloat(form.price);
    if (form.price === '' || Number.isNaN(priceNum) || priceNum < 0) {
      next.price = 'Enter a valid price';
    }
    if (form.imageFiles.length === 0) {
      next.imageFiles = 'At least one product photo is required';
    }
    form.imageFiles.forEach((file, i) => {
      if (file.size > MAX_FILE_SIZE_BYTES) {
        next.imageFiles = `File "${file.name}" exceeds ${MAX_FILE_SIZE_MB}MB`;
      }
    });
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const imageUrls = await Promise.all(form.imageFiles.map(fileToDataUrl));
    const productData: ProductFormData = {
      name: form.name.trim(),
      description: form.description.trim(),
      category: form.category,
      processingTime: form.processingTime.trim(),
      price: Number.parseFloat(form.price),
      quantity: form.quantity,
      status: form.status,
      imageUrls: imageUrls.length > 0 ? imageUrls : undefined,
      imageUrl: imageUrls[0],
    };
    onSubmit(productData);
    onClose();
  };

  const addFiles = (files: FileList | null) => {
    if (!files?.length) return;
    const list = Array.from(files).filter((f) => f.type.startsWith('image/'));
    setForm((f) => ({ ...f, imageFiles: [...f.imageFiles, ...list] }));
    setErrors((e) => ({ ...e, imageFiles: undefined }));
  };

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    addFiles(e.dataTransfer.files);
  };

  const removeImage = (index: number) => {
    setForm((f) => ({
      ...f,
      imageFiles: f.imageFiles.filter((_, i) => i !== index),
    }));
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="add-product-title">
      <div className="modal modal--add-product">
        <div className="modal__head">
          <div>
            <h2 id="add-product-title" className="modal__title">Add Product</h2>
            <p className="modal__subtitle">
              Provide product details, images, and pricing to make your Product available on the platform.
            </p>
          </div>
          <button
            type="button"
            className="modal__close"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal__form">
          <div className="modal__columns">
            <section className="modal__col modal__col--info">
              <h3 className="modal__section-title">General Information</h3>
              <label className="modal__label">
                <span className="modal__label-text">Name <span className="modal__required">*</span></span>
                <input
                  type="text"
                  placeholder="Product Name"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className={errors.name ? 'modal__input--error' : ''}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'err-name' : undefined}
                />
                {errors.name && <span id="err-name" className="modal__error">{errors.name}</span>}
              </label>
              <label className="modal__label">
                <span className="modal__label-text">Description <span className="modal__required">*</span></span>
                <textarea
                  placeholder="Add Description..........."
                  rows={4}
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  className={errors.description ? 'modal__input--error' : ''}
                  aria-invalid={!!errors.description}
                  aria-describedby={errors.description ? 'err-desc' : undefined}
                />
                {errors.description && <span id="err-desc" className="modal__error">{errors.description}</span>}
              </label>
              <label className="modal__label">
                <span className="modal__label-text">Category <span className="modal__required">*</span></span>
                <select
                  value={form.category}
                  onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                  className={errors.category ? 'modal__input--error' : ''}
                  aria-invalid={!!errors.category}
                  aria-describedby={errors.category ? 'err-cat' : undefined}
                >
                  {CATEGORIES.map((opt) => (
                    <option key={opt.value || 'empty'} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                {errors.category && <span id="err-cat" className="modal__error">{errors.category}</span>}
              </label>
              <label className="modal__label">
                <span className="modal__label-text">Processing Time <span className="modal__required">*</span></span>
                <input
                  type="text"
                  placeholder="Enter Time"
                  value={form.processingTime}
                  onChange={(e) => setForm((f) => ({ ...f, processingTime: e.target.value }))}
                  className={errors.processingTime ? 'modal__input--error' : ''}
                  aria-invalid={!!errors.processingTime}
                  aria-describedby={errors.processingTime ? 'err-time' : undefined}
                />
                {errors.processingTime && <span id="err-time" className="modal__error">{errors.processingTime}</span>}
              </label>
              <label className="modal__label">
                <span className="modal__label-text">Price <span className="modal__required">*</span></span>
                <div className="modal__price-wrap">
                  <span className="modal__price-prefix">$</span>
                  <input
                    type="text"
                    inputMode="decimal"
                    placeholder="Enter Price"
                    value={form.price}
                    onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                    className={errors.price ? 'modal__input--error' : ''}
                    aria-invalid={!!errors.price}
                    aria-describedby={errors.price ? 'err-price' : undefined}
                  />
                </div>
                {errors.price && <span id="err-price" className="modal__error">{errors.price}</span>}
              </label>
            </section>

            <section className="modal__col modal__col--media">
              <h3 className="modal__section-title">Product Media</h3>
              <div className="modal__label">
                <span className="modal__label-text">Product Photos <span className="modal__required">*</span></span>
                <div
                  className={`modal__dropzone ${dragActive ? 'modal__dropzone--active' : ''} ${errors.imageFiles ? 'modal__dropzone--error' : ''}`}
                  onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
                  onDragLeave={() => setDragActive(false)}
                  onDrop={onDrop}
                  onClick={() => fileInputRef.current?.click()}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') fileInputRef.current?.click(); }}
                  aria-describedby={errors.imageFiles ? 'err-photos' : undefined}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    className="modal__file-input"
                    onChange={(e) => { addFiles(e.target.files); e.target.value = ''; }}
                    aria-label="Upload product photos"
                  />
                  <span className="modal__dropzone-icon">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                      <line x1="12" y1="22.08" x2="12" y2="12" />
                    </svg>
                  </span>
                  <p className="modal__dropzone-text">
                    Drop your Images, or <span className="modal__dropzone-browse">Click to Browse</span>
                  </p>
                  <p className="modal__dropzone-hint">1600 x 1200 (4:3) recommended, up to 10MB</p>
                </div>
                {errors.imageFiles && <span id="err-photos" className="modal__error">{errors.imageFiles}</span>}
                {previewUrls.length > 0 && (
                  <div className="modal__previews">
                    {previewUrls.map((url, i) => (
                      <div key={i} className="modal__preview">
                        <img src={url} alt="" className="modal__preview-img" />
                        <button type="button" className="modal__preview-remove" onClick={(e) => { e.stopPropagation(); removeImage(i); }} aria-label="Remove">×</button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          </div>

          <div className="modal__actions modal__actions--footer">
            <button type="button" className="modal__btn modal__btn--secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="modal__btn modal__btn--primary">
              Add Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
