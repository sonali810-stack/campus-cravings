'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { database, auth } from '@/lib/firebase';
import { ref, onValue, push, remove } from 'firebase/database';
import { onAuthStateChanged, User } from 'firebase/auth';

/* ─── Types ─── */
interface MenuItem {
  id: string;
  itemName: string;
  description: string;
  price: number;
  imageUrl?: string;
  category?: string;
}
interface CartItem {
  id: string;
  itemId: string;
  itemName: string;
  itemPrice: number;
  quantity: number;
}

/* ─── Demo items (shown if Firebase is empty) ─── */
const demoItems: MenuItem[] = [
  { id: 'd1',  itemName: 'Paneer Tikka Roll',  description: 'Grilled paneer with veggies in a crispy wrap',        price: 80,  category: 'Kathi Junction',   imageUrl: '/egg-wrap.jpg' },
  { id: 'd2',  itemName: 'Chicken Kathi',       description: 'Spicy chicken filling in a flaky paratha',           price: 100, category: 'Kathi Junction',   imageUrl: '/chilli-potato.jpg' },
  { id: 'd3',  itemName: 'Schezwan Maggi',      description: 'Spicy Schezwan sauce Maggi with veggies',            price: 60,  category: 'Maggi Hotspot',    imageUrl: '/chowmein.jpg' },
  { id: 'd4',  itemName: 'Masala Maggi',        description: 'Classic masala Maggi with extra tadka',              price: 50,  category: 'Maggi Hotspot',    imageUrl: '/momos.jpg' },
  { id: 'd5',  itemName: 'Masala Dosa',         description: 'Crispy dosa with spiced potato filling & sambar',    price: 90,  category: 'Southern Stories', imageUrl: '/food.jpg' },
  { id: 'd6',  itemName: 'Idli Sambar',         description: 'Soft idlis served with hot sambar and chutney',      price: 70,  category: 'Southern Stories', imageUrl: '/bread-omelette.jpg' },
  { id: 'd7',  itemName: 'Tteokbokki',          description: 'Chewy rice cakes in spicy Korean sauce',             price: 150, category: 'Chae Ok Please',   imageUrl: '/burger.jpg' },
  { id: 'd8',  itemName: 'Ramen Bowl',          description: 'Authentic Korean ramen with soft-boiled egg',        price: 180, category: 'Chae Ok Please',   imageUrl: '/French-fries.jpg' },
  { id: 'd9',  itemName: 'Cold Coffee',         description: 'Chilled campus-style cold coffee with cream',        price: 60,  category: 'Maggi Hotspot',    imageUrl: '/coffee.jpg' },
  { id: 'd10', itemName: 'Sweet Tea',           description: 'Freshly brewed masala chai',                         price: 20,  category: 'Southern Stories', imageUrl: '/tea.jpg' },
  { id: 'd11', itemName: 'Club Sandwich',       description: 'Triple-decker sandwich with veggies & cheese',       price: 110, category: 'Kathi Junction',   imageUrl: '/club-sandwich.jpg' },
  { id: 'd12', itemName: 'Cold Drink',          description: 'Chilled beverages to cool you down',                 price: 30,  category: 'Chae Ok Please',   imageUrl: '/cold-drink.jpg' },
];

const categoryEmojis: Record<string, string> = {
  'Kathi Junction': '🌯', 'Maggi Hotspot': '🍝',
  'Southern Stories': '🥘', 'Chae Ok Please': '🍜', All: '🍽️',
};

function resolveImageUrl(url?: string): string {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  return url.startsWith('/') ? url : '/' + url;
}

function FoodImage({ src, alt, fallback }: { src: string; alt: string; fallback: string }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 60 }}>
        <span>{fallback}</span>
      </div>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} onError={() => setFailed(true)}
      style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }}
      className="group-hover:scale-110" />
  );
}

/* ─── Login Required Modal ─── */
function LoginModal({ onClose, onLogin }: { onClose: () => void; onLogin: () => void }) {
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}
      onClick={onClose}>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)' }} />
      <div className="glass" onClick={e => e.stopPropagation()}
        style={{ position: 'relative', zIndex: 1, borderRadius: 24, padding: 40, maxWidth: 420, width: '100%', border: '1px solid rgba(255,255,255,0.12)', textAlign: 'center' }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>🔐</div>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#fff', marginBottom: 8 }}>Login Required</h2>
        <p style={{ color: '#9ca3af', marginBottom: 28, lineHeight: 1.6 }}>
          You need to be logged in to add items to your cart and place orders.
        </p>
        <div style={{ display: 'flex', gap: 12 }}>
          <button onClick={onClose}
            style={{ flex: 1, padding: '12px', borderRadius: 12, border: '1px solid rgba(255,255,255,0.15)', background: 'transparent', color: '#d1d5db', cursor: 'pointer', fontWeight: 500 }}>
            Cancel
          </button>
          <button onClick={onLogin} className="btn-primary"
            style={{ flex: 1, padding: '12px', borderRadius: 12 }}>
            Sign In →
          </button>
        </div>
        <p style={{ marginTop: 16, color: '#6b7280', fontSize: '0.8rem' }}>
          Don&apos;t have an account?{' '}
          <a href="/signup" style={{ color: '#f97316', textDecoration: 'none' }}>Sign up free</a>
        </p>
      </div>
    </div>
  );
}

/* ─── Payment Modal ─── */
type PayStep = 'form' | 'processing' | 'success';
interface ReceiptData {
  orderId: string;
  items: CartItem[];
  total: number;
  userName: string;
  timestamp: string;
  method: string;
  eta: string;
}

function PaymentModal({
  cart, total, user, onClose, onSuccess,
}: {
  cart: CartItem[]; total: number; user: User;
  onClose: () => void; onSuccess: (r: ReceiptData) => void;
}) {
  const [step, setStep] = useState<PayStep>('form');
  const [method, setMethod] = useState<'card' | 'upi' | 'wallet'>('card');
  const [card, setCard] = useState({ number: '', name: '', expiry: '', cvv: '' });
  const [upi, setUpi] = useState('');
  const [progress, setProgress] = useState(0);

  const formatCard = (v: string) =>
    v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
  const formatExpiry = (v: string) =>
    v.replace(/\D/g, '').slice(0, 4).replace(/(.{2})/, '$1/');

  const pay = () => {
    setStep('processing');
    let pct = 0;
    const iv = setInterval(() => {
      pct += Math.random() * 18 + 5;
      setProgress(Math.min(pct, 98));
      if (pct >= 98) {
        clearInterval(iv);
        setTimeout(() => {
          setProgress(100);
          setTimeout(() => {
            setStep('success');
            const receipt: ReceiptData = {
              orderId: 'CC-' + Date.now().toString(36).toUpperCase(),
              items: cart,
              total,
              userName: user.displayName || user.email?.split('@')[0] || 'Student',
              timestamp: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
              method: method === 'card' ? `Card ••••${card.number.replace(/\s/g, '').slice(-4)}` : method === 'upi' ? `UPI (${upi})` : 'Campus Wallet',
              eta: `${10 + Math.floor(Math.random() * 10)} minutes`,
            };
            setTimeout(() => onSuccess(receipt), 900);
          }, 300);
        }, 500);
      }
    }, 120);
  };

  const valid = method === 'card'
    ? card.number.replace(/\s/g, '').length === 16 && card.name && card.expiry.length === 5 && card.cvv.length === 3
    : method === 'upi' ? upi.includes('@')
    : true;

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.82)', backdropFilter: 'blur(10px)' }} onClick={step === 'form' ? onClose : undefined} />

      <div className="glass" onClick={e => e.stopPropagation()}
        style={{ position: 'relative', zIndex: 1, borderRadius: 28, width: '100%', maxWidth: 480, border: '1px solid rgba(255,255,255,0.12)', overflow: 'hidden', maxHeight: '92vh', overflowY: 'auto' }}>

        {/* Header */}
        <div style={{ background: 'linear-gradient(135deg,#f97316,#ea580c)', padding: '20px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.75rem', fontWeight: 500 }}>CAMPUS CRAVINGS</div>
            <div style={{ color: '#fff', fontSize: '1.25rem', fontWeight: 800 }}>
              {step === 'form' ? 'Secure Payment' : step === 'processing' ? 'Processing...' : 'Payment Done!'}
            </div>
          </div>
          {step === 'form' && (
            <button onClick={onClose}
              style={{ background: 'rgba(255,255,255,0.2)', border: 'none', color: '#fff', width: 32, height: 32, borderRadius: '50%', cursor: 'pointer', fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              ×
            </button>
          )}
        </div>

        <div style={{ padding: 24 }}>
          {/* STEP: FORM */}
          {step === 'form' && (
            <>
              {/* Order summary */}
              <div style={{ background: 'rgba(249,115,22,0.08)', borderRadius: 16, padding: 16, marginBottom: 20, border: '1px solid rgba(249,115,22,0.2)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <span style={{ color: '#fb923c', fontWeight: 700, fontSize: '0.9rem' }}>Order Summary</span>
                  <span style={{ color: '#fff', fontWeight: 800, fontSize: '1.1rem' }}>₹{total.toFixed(2)}</span>
                </div>
                {cart.map(ci => (
                  <div key={ci.id} style={{ display: 'flex', justifyContent: 'space-between', color: '#9ca3af', fontSize: '0.8rem', marginBottom: 4 }}>
                    <span>{ci.itemName} × {ci.quantity}</span>
                    <span>₹{(ci.itemPrice * ci.quantity).toFixed(0)}</span>
                  </div>
                ))}
                <div style={{ borderTop: '1px solid rgba(249,115,22,0.2)', marginTop: 10, paddingTop: 10, display: 'flex', justifyContent: 'space-between', color: '#d1d5db', fontSize: '0.85rem' }}>
                  <span>Delivery Fee</span><span style={{ color: '#4ade80' }}>FREE 🎉</span>
                </div>
              </div>

              {/* Payment method tabs */}
              <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
                {(['card', 'upi', 'wallet'] as const).map(m => (
                  <button key={m} onClick={() => setMethod(m)}
                    style={{ flex: 1, padding: '10px 4px', borderRadius: 12, border: method === m ? '2px solid #f97316' : '1px solid rgba(255,255,255,0.12)', background: method === m ? 'rgba(249,115,22,0.15)' : 'transparent', color: method === m ? '#fb923c' : '#9ca3af', fontWeight: method === m ? 700 : 400, cursor: 'pointer', fontSize: '0.8rem', transition: 'all 0.2s' }}>
                    {m === 'card' ? '💳 Card' : m === 'upi' ? '📱 UPI' : '🏦 Wallet'}
                  </button>
                ))}
              </div>

              {/* Card form */}
              {method === 'card' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div>
                    <label style={{ color: '#9ca3af', fontSize: '0.8rem', display: 'block', marginBottom: 6 }}>Card Number</label>
                    <input value={card.number} onChange={e => setCard(p => ({ ...p, number: formatCard(e.target.value) }))}
                      placeholder="1234 5678 9012 3456" maxLength={19}
                      style={{ width: '100%', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 12, padding: '12px 14px', color: '#fff', fontSize: '1rem', letterSpacing: '0.05em', outline: 'none', boxSizing: 'border-box' }} />
                  </div>
                  <div>
                    <label style={{ color: '#9ca3af', fontSize: '0.8rem', display: 'block', marginBottom: 6 }}>Name on Card</label>
                    <input value={card.name} onChange={e => setCard(p => ({ ...p, name: e.target.value }))}
                      placeholder="JOHN DOE"
                      style={{ width: '100%', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 12, padding: '12px 14px', color: '#fff', fontSize: '0.95rem', outline: 'none', boxSizing: 'border-box' }} />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                    <div>
                      <label style={{ color: '#9ca3af', fontSize: '0.8rem', display: 'block', marginBottom: 6 }}>Expiry (MM/YY)</label>
                      <input value={card.expiry} onChange={e => setCard(p => ({ ...p, expiry: formatExpiry(e.target.value) }))}
                        placeholder="MM/YY" maxLength={5}
                        style={{ width: '100%', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 12, padding: '12px 14px', color: '#fff', outline: 'none', boxSizing: 'border-box' }} />
                    </div>
                    <div>
                      <label style={{ color: '#9ca3af', fontSize: '0.8rem', display: 'block', marginBottom: 6 }}>CVV</label>
                      <input value={card.cvv} onChange={e => setCard(p => ({ ...p, cvv: e.target.value.replace(/\D/g,'').slice(0,3) }))}
                        placeholder="•••" maxLength={3} type="password"
                        style={{ width: '100%', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 12, padding: '12px 14px', color: '#fff', outline: 'none', boxSizing: 'border-box' }} />
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#6b7280', fontSize: '0.75rem', marginTop: 4 }}>
                    <span>🔒</span> Your payment is secured with 256-bit SSL encryption
                  </div>
                </div>
              )}

              {/* UPI form */}
              {method === 'upi' && (
                <div>
                  <label style={{ color: '#9ca3af', fontSize: '0.8rem', display: 'block', marginBottom: 6 }}>UPI ID</label>
                  <input value={upi} onChange={e => setUpi(e.target.value)}
                    placeholder="yourname@upi"
                    style={{ width: '100%', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 12, padding: '14px', color: '#fff', fontSize: '1rem', outline: 'none', boxSizing: 'border-box' }} />
                  <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
                    {['@okaxis', '@paytm', '@ybl', '@oksbi'].map(suffix => (
                      <button key={suffix} onClick={() => setUpi(p => p.split('@')[0] + suffix)}
                        style={{ padding: '6px 12px', borderRadius: 9999, border: '1px solid rgba(255,255,255,0.15)', background: 'transparent', color: '#9ca3af', cursor: 'pointer', fontSize: '0.75rem' }}>
                        {suffix}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Wallet */}
              {method === 'wallet' && (
                <div style={{ textAlign: 'center', padding: '24px 0' }}>
                  <div style={{ fontSize: 48, marginBottom: 12 }}>🏦</div>
                  <div style={{ color: '#fff', fontWeight: 700, marginBottom: 6 }}>Campus Wallet Balance</div>
                  <div style={{ fontSize: '2rem', fontWeight: 900, background: 'linear-gradient(135deg,#f97316,#fbbf24)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    ₹{(total + 150 + Math.random() * 200).toFixed(2)}
                  </div>
                  <div style={{ color: '#4ade80', fontSize: '0.85rem', marginTop: 8 }}>✓ Sufficient balance available</div>
                </div>
              )}

              <button onClick={pay} disabled={!valid} className="btn-primary"
                style={{ width: '100%', marginTop: 20, padding: '16px', fontSize: '1rem', borderRadius: 14, opacity: valid ? 1 : 0.5, cursor: valid ? 'pointer' : 'not-allowed' }}>
                Pay ₹{total.toFixed(2)} Now 🔒
              </button>
            </>
          )}

          {/* STEP: PROCESSING */}
          {step === 'processing' && (
            <div style={{ textAlign: 'center', padding: '32px 0' }}>
              <div style={{ fontSize: 56, marginBottom: 20 }}>
                {progress < 40 ? '🔄' : progress < 80 ? '🔐' : '✅'}
              </div>
              <h3 style={{ color: '#fff', fontWeight: 800, fontSize: '1.25rem', marginBottom: 8 }}>
                {progress < 40 ? 'Connecting to bank...' : progress < 80 ? 'Verifying payment...' : 'Confirming order...'}
              </h3>
              <p style={{ color: '#9ca3af', fontSize: '0.9rem', marginBottom: 28 }}>Please don&apos;t close this window</p>
              {/* Progress bar */}
              <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 9999, height: 8, overflow: 'hidden', marginBottom: 12 }}>
                <div style={{ height: '100%', borderRadius: 9999, background: 'linear-gradient(90deg,#f97316,#fbbf24)', width: `${progress}%`, transition: 'width 0.15s ease' }} />
              </div>
              <div style={{ color: '#6b7280', fontSize: '0.8rem' }}>{Math.round(progress)}%</div>
            </div>
          )}

          {/* STEP: SUCCESS (brief) */}
          {step === 'success' && (
            <div style={{ textAlign: 'center', padding: '32px 0' }}>
              <div style={{ fontSize: 64 }}>🎉</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─── Receipt Modal ─── */
function ReceiptModal({ receipt, onClose }: { receipt: ReceiptData; onClose: () => void }) {
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 1100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)' }} />
      <div className="glass" style={{ position: 'relative', zIndex: 1, borderRadius: 28, width: '100%', maxWidth: 460, border: '1px solid rgba(255,255,255,0.12)', overflow: 'hidden', maxHeight: '92vh', overflowY: 'auto' }}>

        {/* Success header */}
        <div style={{ background: 'linear-gradient(135deg,#22c55e,#16a34a)', padding: '28px 24px', textAlign: 'center' }}>
          <div style={{ fontSize: 56, marginBottom: 8 }}>✅</div>
          <div style={{ color: '#fff', fontSize: '1.5rem', fontWeight: 900 }}>Payment Successful!</div>
          <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem', marginTop: 4 }}>Your order is confirmed 🎉</div>
        </div>

        <div style={{ padding: 24 }}>
          {/* Order ID + time */}
          <div style={{ background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.2)', borderRadius: 16, padding: 16, marginBottom: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <div>
                <div style={{ color: '#86efac', fontSize: '0.75rem', fontWeight: 600 }}>ORDER ID</div>
                <div style={{ color: '#fff', fontWeight: 800, fontFamily: 'monospace', fontSize: '1.1rem' }}>{receipt.orderId}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ color: '#86efac', fontSize: '0.75rem', fontWeight: 600 }}>PLACED AT</div>
                <div style={{ color: '#d1d5db', fontSize: '0.85rem' }}>{receipt.timestamp}</div>
              </div>
            </div>
          </div>

          {/* Customer */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20, padding: '12px 16px', background: 'rgba(255,255,255,0.04)', borderRadius: 14 }}>
            <div style={{ width: 42, height: 42, borderRadius: '50%', background: 'linear-gradient(135deg,#f97316,#ea580c)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>👤</div>
            <div>
              <div style={{ color: '#fff', fontWeight: 700 }}>{receipt.userName}</div>
              <div style={{ color: '#9ca3af', fontSize: '0.8rem' }}>Campus Cravings Member</div>
            </div>
          </div>

          {/* Items */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ color: '#9ca3af', fontSize: '0.8rem', fontWeight: 600, marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Items Ordered</div>
            {receipt.items.map(ci => (
              <div key={ci.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 22 }}>🍽️</span>
                  <div>
                    <div style={{ color: '#fff', fontWeight: 600, fontSize: '0.9rem' }}>{ci.itemName}</div>
                    <div style={{ color: '#6b7280', fontSize: '0.75rem' }}>Qty: {ci.quantity} × ₹{ci.itemPrice}</div>
                  </div>
                </div>
                <div style={{ color: '#fb923c', fontWeight: 700 }}>₹{(ci.itemPrice * ci.quantity).toFixed(0)}</div>
              </div>
            ))}
          </div>

          {/* Totals */}
          <div style={{ background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.2)', borderRadius: 16, padding: 16, marginBottom: 20 }}>
            {[
              { label: 'Subtotal', value: `₹${receipt.total.toFixed(2)}` },
              { label: 'Delivery Fee', value: 'FREE', accent: true },
              { label: 'GST (5%)', value: `₹${(receipt.total * 0.05).toFixed(2)}` },
            ].map(row => (
              <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, color: row.accent ? '#4ade80' : '#9ca3af', fontSize: '0.875rem' }}>
                <span>{row.label}</span><span>{row.value}</span>
              </div>
            ))}
            <div style={{ borderTop: '1px solid rgba(249,115,22,0.25)', paddingTop: 12, marginTop: 4, display: 'flex', justifyContent: 'space-between', color: '#fff', fontWeight: 800, fontSize: '1.1rem' }}>
              <span>Total Paid</span>
              <span style={{ background: 'linear-gradient(135deg,#f97316,#fbbf24)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                ₹{(receipt.total * 1.05).toFixed(2)}
              </span>
            </div>
          </div>

          {/* Payment method + ETA */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 24 }}>
            <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 14, padding: 14 }}>
              <div style={{ color: '#9ca3af', fontSize: '0.75rem', marginBottom: 4 }}>PAID VIA</div>
              <div style={{ color: '#fff', fontWeight: 700, fontSize: '0.9rem' }}>💳 {receipt.method}</div>
            </div>
            <div style={{ background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.2)', borderRadius: 14, padding: 14 }}>
              <div style={{ color: '#86efac', fontSize: '0.75rem', marginBottom: 4 }}>ETA</div>
              <div style={{ color: '#4ade80', fontWeight: 700, fontSize: '0.9rem' }}>⏱ {receipt.eta}</div>
            </div>
          </div>

          {/* Status stepper */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ color: '#9ca3af', fontSize: '0.8rem', fontWeight: 600, marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Order Status</div>
            {['Order Placed ✅', 'Being Prepared 👨‍🍳', 'Ready for Pickup 🛎️'].map((step, i) => (
              <div key={step} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: i === 0 ? '#22c55e' : i === 1 ? '#f97316' : 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, color: '#fff', fontWeight: 800, flexShrink: 0 }}>
                  {i === 0 ? '✓' : i === 1 ? '⟳' : i + 1}
                </div>
                <span style={{ color: i === 0 ? '#4ade80' : i === 1 ? '#fb923c' : '#6b7280', fontWeight: i < 2 ? 600 : 400, fontSize: '0.875rem' }}>{step}</span>
              </div>
            ))}
          </div>

          <button onClick={onClose} className="btn-primary"
            style={{ width: '100%', padding: '14px', fontSize: '1rem', borderRadius: 14 }}>
            Back to Menu 🍽️
          </button>

          <p style={{ textAlign: 'center', color: '#6b7280', fontSize: '0.75rem', marginTop: 14 }}>
            A confirmation will be sent to your registered email.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ─── Main Menu Page ─── */
export default function MenuPage() {
  const [items, setItems]               = useState<MenuItem[]>(demoItems);
  const [cart, setCart]                 = useState<CartItem[]>([]);
  const [search, setSearch]             = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [cartOpen, setCartOpen]         = useState(false);
  const [loading, setLoading]           = useState(true);
  const [addedItems, setAddedItems]     = useState<Set<string>>(new Set());
  const [user, setUser]                 = useState<User | null>(null);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showPayment, setShowPayment]   = useState(false);
  const [receipt, setReceipt]           = useState<ReceiptData | null>(null);
  const router = useRouter();

  const categories = ['All', 'Kathi Junction', 'Maggi Hotspot', 'Southern Stories', 'Chae Ok Please'];

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, setUser);
    return unsub;
  }, []);

  useEffect(() => {
    const menuRef = ref(database, '/menuItems');
    const unsub = onValue(menuRef, (snap) => {
      if (snap.exists()) {
        const data: MenuItem[] = [];
        snap.forEach(c => { data.push({ id: c.key!, ...c.val() }); });
        setItems(data);
      }
      setLoading(false);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    const cartRef = ref(database, '/cart');
    const unsub = onValue(cartRef, (snap) => {
      if (snap.exists()) {
        const data: CartItem[] = [];
        snap.forEach(c => { data.push({ id: c.key!, ...c.val() }); });
        setCart(data);
      } else setCart([]);
    });
    return () => unsub();
  }, []);

  const filtered = items.filter(item => {
    const matchSearch = item.itemName.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === 'All' || item.category === activeCategory;
    return matchSearch && matchCat;
  });

  const addToCart = async (item: MenuItem) => {
    if (!user) { setShowLoginModal(true); return; }
    const cartRef = ref(database, '/cart');
    await push(cartRef, { itemId: item.id, itemName: item.itemName, itemPrice: item.price, quantity: 1 });
    setAddedItems(prev => new Set([...prev, item.id]));
    setTimeout(() => setAddedItems(prev => { const n = new Set(prev); n.delete(item.id); return n; }), 1500);
  };

  const removeFromCart = async (id: string) => { await remove(ref(database, `/cart/${id}`)); };

  const clearCart = async () => {
    for (const ci of cart) await remove(ref(database, `/cart/${ci.id}`));
  };

  const cartTotal = cart.reduce((a, c) => a + c.itemPrice * c.quantity, 0);
  const cartCount = cart.reduce((a, c) => a + c.quantity, 0);
  const emojiForItem = (item: MenuItem) => categoryEmojis[item.category || ''] || '🍽️';

  const handlePaymentSuccess = async (r: ReceiptData) => {
    setShowPayment(false);
    setCartOpen(false);
    await clearCart();
    setReceipt(r);
  };

  return (
    <div className="page-bg">
      <Navbar />

      {/* Login Modal */}
      {showLoginModal && (
        <LoginModal onClose={() => setShowLoginModal(false)} onLogin={() => router.push('/login')} />
      )}

      {/* Payment Modal */}
      {showPayment && user && (
        <PaymentModal cart={cart} total={cartTotal} user={user}
          onClose={() => setShowPayment(false)}
          onSuccess={handlePaymentSuccess} />
      )}

      {/* Receipt Modal */}
      {receipt && (
        <ReceiptModal receipt={receipt} onClose={() => setReceipt(null)} />
      )}

      {/* ── Header ── */}
      <section className="pt-28 pb-10 px-4 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 glass-orange rounded-full px-4 py-2 mb-4 text-sm text-orange-300">
              🍽️ Fresh &amp; Hot
            </div>
            <h1 className="text-5xl font-black text-white" style={{ fontFamily: 'Sora, sans-serif' }}>
              Our <span className="gradient-text">Menu</span>
            </h1>
            <p className="text-gray-400 mt-3">Explore dishes from all our campus outlets</p>
            {!user && (
              <div className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-full text-sm text-yellow-300 border border-yellow-500/30 bg-yellow-500/10">
                ⚠️ <a href="/login" style={{ color: '#fde68a', textDecoration: 'none', fontWeight: 600 }}>Sign in</a> to add items to cart &amp; order
              </div>
            )}
          </div>

          {/* Search */}
          <div className="max-w-lg mx-auto relative mb-8">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input type="text" placeholder="Search menu items..." value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 glass rounded-2xl text-white placeholder-gray-500 focus:outline-none bg-white/5 transition-all"
              style={{ border: '1px solid rgba(255,255,255,0.1)' }} />
          </div>

          {/* Category tabs */}
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map(cat => (
              <button key={cat} onClick={() => setActiveCategory(cat)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 6, padding: '10px 20px', borderRadius: 9999,
                  fontSize: '0.875rem', fontWeight: 500, cursor: 'pointer', transition: 'all 0.2s',
                  background: activeCategory === cat ? '#f97316' : 'rgba(255,255,255,0.05)',
                  color: activeCategory === cat ? '#fff' : '#9ca3af',
                  border: activeCategory === cat ? 'none' : '1px solid rgba(255,255,255,0.1)',
                  boxShadow: activeCategory === cat ? '0 8px 20px rgba(249,115,22,0.3)' : 'none',
                }}>
                <span>{categoryEmojis[cat]}</span>{cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Grid ── */}
      <section className="pb-32 px-4">
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="rounded-3xl overflow-hidden glass">
                  <div className="shimmer h-44 w-full" />
                  <div className="p-4 space-y-3">
                    <div className="shimmer h-5 w-3/4 rounded-lg" />
                    <div className="shimmer h-4 w-full rounded-lg" />
                    <div className="shimmer h-10 w-full rounded-xl" />
                  </div>
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-24">
              <div className="text-6xl mb-4">🥺</div>
              <h3 className="text-2xl font-bold text-white mb-2">No items found</h3>
              <p className="text-gray-400">Try a different search or category</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map(item => (
                <div key={item.id}
                  className="group rounded-3xl overflow-hidden glass border border-white/5 hover:border-orange-500/30 card-hover"
                  style={{ transition: 'all 0.3s' }}>
                  <div className="h-44 bg-gradient-to-br from-orange-500/10 to-red-500/10 relative overflow-hidden">
                    <FoodImage src={resolveImageUrl(item.imageUrl)} alt={item.itemName} fallback={emojiForItem(item)} />
                    {item.category && (
                      <span className="absolute top-3 left-3 glass-orange text-orange-300 text-xs px-2.5 py-1 rounded-full">
                        {item.category}
                      </span>
                    )}
                    {!user && (
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <span style={{ color: '#fde68a', fontSize: '0.8rem', fontWeight: 600, background: 'rgba(0,0,0,0.6)', padding: '6px 12px', borderRadius: 9999 }}>🔒 Login to order</span>
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <h3 className="text-white font-bold text-lg mb-1 group-hover:text-orange-300" style={{ transition: 'color 0.2s' }}>
                      {item.itemName}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-2">{item.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="text-xl font-bold gradient-text">₹{item.price}</div>
                      <button onClick={() => addToCart(item)}
                        style={{
                          padding: '8px 16px', borderRadius: 12, fontSize: '0.875rem', fontWeight: 600,
                          border: 'none', cursor: 'pointer', transition: 'all 0.2s',
                          background: addedItems.has(item.id) ? '#22c55e' : '#f97316',
                          color: '#fff',
                          transform: addedItems.has(item.id) ? 'scale(0.95)' : 'scale(1)',
                        }}>
                        {addedItems.has(item.id) ? '✓ Added!' : user ? '+ Add to Cart' : '🔒 Login'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Cart FAB ── */}
      {cartCount > 0 && (
        <button onClick={() => setCartOpen(true)} className="animate-pulse-glow"
          style={{ position: 'fixed', bottom: 32, right: 32, zIndex: 40, width: 64, height: 64, borderRadius: '50%', background: '#f97316', color: '#fff', border: 'none', cursor: 'pointer', fontSize: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 32px rgba(249,115,22,0.4)', transition: 'transform 0.2s' }}>
          🛒
          <span style={{ position: 'absolute', top: -8, right: -8, background: '#ef4444', color: '#fff', fontSize: '0.7rem', fontWeight: 800, width: 24, height: 24, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {cartCount}
          </span>
        </button>
      )}

      {/* ── Cart Drawer ── */}
      {cartOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex' }}>
          <div style={{ flex: 1, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }} onClick={() => setCartOpen(false)} />
          <div style={{ width: '100%', maxWidth: 420, background: '#111', borderLeft: '1px solid rgba(255,255,255,0.08)', display: 'flex', flexDirection: 'column', height: '100%' }}>
            {/* Cart header */}
            <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <h2 style={{ color: '#fff', fontWeight: 800, fontSize: '1.25rem', margin: 0 }}>Your Cart 🛒</h2>
                <p style={{ color: '#9ca3af', fontSize: '0.8rem', margin: '4px 0 0' }}>{cartCount} items</p>
              </div>
              <button onClick={() => setCartOpen(false)}
                style={{ background: 'rgba(255,255,255,0.08)', border: 'none', color: '#fff', width: 36, height: 36, borderRadius: '50%', cursor: 'pointer', fontSize: 20 }}>×</button>
            </div>

            {/* Items */}
            <div style={{ flex: 1, overflowY: 'auto', padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {cart.length === 0 ? (
                <div style={{ textAlign: 'center', paddingTop: 80 }}>
                  <div style={{ fontSize: 56, marginBottom: 16 }}>🛒</div>
                  <p style={{ color: '#6b7280' }}>Your cart is empty</p>
                </div>
              ) : cart.map(ci => (
                <div key={ci.id} className="glass" style={{ borderRadius: 16, padding: 16, display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div className="glass-orange" style={{ width: 48, height: 48, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>🍽️</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ color: '#fff', fontWeight: 600, fontSize: '0.9rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{ci.itemName}</div>
                    <div style={{ color: '#fb923c', fontSize: '0.8rem', fontWeight: 700, marginTop: 2 }}>₹{ci.itemPrice} × {ci.quantity}</div>
                  </div>
                  <div style={{ color: '#f97316', fontWeight: 700, marginRight: 8 }}>₹{(ci.itemPrice * ci.quantity).toFixed(0)}</div>
                  <button onClick={() => removeFromCart(ci.id)}
                    style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)', color: '#f87171', width: 32, height: 32, borderRadius: 8, cursor: 'pointer', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>×</button>
                </div>
              ))}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div style={{ padding: 20, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <span style={{ color: '#9ca3af' }}>Subtotal</span>
                  <span style={{ color: '#fff', fontWeight: 700 }}>₹{cartTotal.toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <span style={{ color: '#9ca3af' }}>Delivery</span>
                  <span style={{ color: '#4ade80', fontWeight: 600 }}>FREE</span>
                </div>
                <div style={{ background: 'linear-gradient(135deg,rgba(249,115,22,0.15),rgba(234,88,12,0.15))', borderRadius: 14, padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, border: '1px solid rgba(249,115,22,0.2)' }}>
                  <span style={{ color: '#fb923c', fontWeight: 700 }}>Total</span>
                  <span style={{ color: '#fff', fontWeight: 900, fontSize: '1.25rem' }}>₹{cartTotal.toFixed(2)}</span>
                </div>
                <button onClick={() => { setCartOpen(false); setShowPayment(true); }} className="btn-primary"
                  style={{ width: '100%', padding: '16px', fontSize: '1rem', borderRadius: 14 }}>
                  Proceed to Pay 🔒
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
