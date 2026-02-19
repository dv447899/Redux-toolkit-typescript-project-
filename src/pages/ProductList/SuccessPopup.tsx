interface SuccessPopupProps {
  onClose: () => void;
}

export default function SuccessPopup({ onClose }: SuccessPopupProps): React.JSX.Element {
  return (
    <div className="success-popup-overlay" role="alertdialog" aria-labelledby="success-popup-title">
      <div className="success-popup">
        <span className="success-popup__icon" aria-hidden>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        </span>
        <h3 id="success-popup-title" className="success-popup__title">Product successfully added</h3>
        <p className="success-popup__text">Your product is now available on the platform.</p>
        <button type="button" className="success-popup__btn" onClick={onClose}>
          OK
        </button>
      </div>
    </div>
  );
}
