import React, { useState } from 'react';
import { FaLock, FaCreditCard, FaMapMarkerAlt } from 'react-icons/fa';

const Payment = ({ total, onSuccess }) => {
  const [address, setAddress] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [processing, setProcessing] = useState(false);

  const formatCardNumber = (value) => {
    const v = value.replace(/\D/g, '').slice(0, 16);
    return v.replace(/(.{4})/g, '$1 ').trim();
  };

  const formatExpiry = (value) => {
    const v = value.replace(/\D/g, '').slice(0, 4);
    return v.length >= 3 ? `${v.slice(0, 2)}/${v.slice(2)}` : v;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setProcessing(true);
    // Paiement simulé (démo) — aucun vrai débit.
    setTimeout(() => {
      setProcessing(false);
      onSuccess && onSuccess(address.trim());
    }, 1200);
  };

  return (
    <div className="payment">
      <div className="pay-amount">Montant à payer : <b>{total.toFixed(2)}€</b></div>
      <form onSubmit={handleSubmit} className="pay-form">
        <div className="field">
          <label><FaMapMarkerAlt size={11} /> Adresse de livraison</label>
          <input type="text" placeholder="12 Rue de la Paix, 75002 Paris"
            value={address} onChange={(e) => setAddress(e.target.value)} required />
        </div>
        <div className="field">
          <label><FaCreditCard size={11} /> Numéro de carte</label>
          <input type="text" inputMode="numeric" placeholder="1234 5678 9012 3456"
            value={cardNumber} onChange={(e) => setCardNumber(formatCardNumber(e.target.value))} required />
        </div>
        <div className="field-row">
          <div className="field">
            <label>Expiration</label>
            <input type="text" inputMode="numeric" placeholder="MM/AA"
              value={expiry} onChange={(e) => setExpiry(formatExpiry(e.target.value))} maxLength={5} required />
          </div>
          <div className="field">
            <label>CVV</label>
            <input type="text" inputMode="numeric" placeholder="123"
              value={cvv} onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 3))} maxLength={3} required />
          </div>
        </div>
        <button type="submit" className="pay-btn" disabled={processing}>
          {processing ? 'Paiement en cours…' : <><FaLock size={12} /> Payer {total.toFixed(2)}€</>}
        </button>
      </form>
    </div>
  );
};

export default Payment;
