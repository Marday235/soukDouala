import { useState } from 'react';
import { ArrowLeft, Camera, X, ChevronDown } from 'lucide-react';
import { CATEGORIES, DOUALA_QUARTIERS, CONDITIONS } from '../../types';
import { useApp } from '../../hooks/useApp';

interface CreateListingProps {
  onBack: () => void;
  onSuccess: () => void;
}

const DEMO_IMAGES = [
  'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1596496050827-8299e0220de1?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=400&h=300&fit=crop',
];

export function CreateListing({ onBack, onSuccess }: CreateListingProps) {
  const { currentUser } = useApp();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    title: '',
    category: '',
    price: '',
    description: '',
    location: currentUser?.location || '',
    condition: '',
    images: [] as string[],
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const set = (key: string, val: string) => setForm(f => ({ ...f, [key]: val }));


  const handleAddPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
  
    if (!file) return;
  
    // limite à 3 images
    if (form.images.length >= 3) return;
  
    const reader = new FileReader();
  
    reader.onloadend = () => {
      setForm((f) => ({
        ...f,
        images: [...f.images, reader.result as string],
      }));
    };
  
    reader.readAsDataURL(file);
  };

  const handleSubmit = async () => {
    setLoading(true);
    // Simulate Convex insert
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    setSuccess(true);
    setTimeout(() => onSuccess(), 2000);
  };

  const isStep1Valid = form.title.trim().length > 3 && form.category !== '';
  const isStep2Valid = form.price !== '' && parseInt(form.price) > 0 && form.location !== '';

  if (success) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'var(--color-primary)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
        padding: 32,
      }}>
        <div style={{ fontSize: 64 }}>🎉</div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, color: 'white', fontSize: 24, textAlign: 'center' }}>
          Annonce publiée !
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.8)', textAlign: 'center', lineHeight: 1.6 }}>
          Votre annonce est maintenant visible par tous les étudiants tchadiens à Douala.
        </p>
      </div>
    );
  }

  return (
    <div style={{ background: 'var(--color-surface-2)', minHeight: '100vh', paddingBottom: 80 }}>
      {/* Header */}
      <div style={{
        background: 'var(--color-primary)',
        padding: '12px 16px 20px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <button
            onClick={onBack}
            style={{ background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '50%', width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'white' }}
          >
            <ArrowLeft size={18} />
          </button>
          <h1 style={{ color: 'white', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, margin: 0 }}>
            Nouvelle annonce
          </h1>
        </div>

        {/* Progress */}
        <div style={{ display: 'flex', gap: 8 }}>
          {[1, 2, 3].map(s => (
            <div key={s} style={{
              flex: 1,
              height: 4,
              borderRadius: 2,
              background: s <= step ? 'white' : 'rgba(255,255,255,0.3)',
              transition: 'background 0.3s',
            }} />
          ))}
        </div>
        <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: 12, marginTop: 6, fontFamily: 'var(--font-display)' }}>
          Étape {step} sur 3
        </div>
      </div>

      <div style={{ padding: 16 }}>
        {/* STEP 1: Title & Category */}
        {step === 1 && (
          <div className="page-enter">
            <div style={{ background: 'white', borderRadius: 'var(--radius-md)', padding: 20, marginBottom: 16 }}>
              <label style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, marginBottom: 8, color: 'var(--color-text)' }}>
                Titre de l'annonce *
              </label>
              <input
                className="input-field"
                placeholder="Ex: Livres de droit L2, iPhone 12, Cours de maths..."
                value={form.title}
                onChange={e => set('title', e.target.value)}
              />
              <div style={{ fontSize: 11, color: 'var(--color-text-3)', marginTop: 4 }}>{form.title.length}/80 caractères</div>
            </div>

            <div style={{ background: 'white', borderRadius: 'var(--radius-md)', padding: 20 }}>
              <label style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, marginBottom: 12, color: 'var(--color-text)' }}>
                Catégorie *
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                {CATEGORIES.map(cat => {
                  const active = form.category === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => set('category', cat.id)}
                      style={{
                        background: active ? `${cat.color}15` : 'var(--color-surface-3)',
                        border: `2px solid ${active ? cat.color : 'transparent'}`,
                        borderRadius: 'var(--radius-sm)',
                        padding: '12px 10px',
                        cursor: 'pointer',
                        textAlign: 'left',
                        transition: 'all 0.15s',
                      }}
                    >
                      <div style={{ fontSize: 22, marginBottom: 4 }}>{cat.emoji}</div>
                      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 12, color: active ? cat.color : 'var(--color-text)' }}>
                        {cat.label}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Price, Location, Condition */}
        {step === 2 && (
          <div className="page-enter">
            <div style={{ background: 'white', borderRadius: 'var(--radius-md)', padding: 20, marginBottom: 16 }}>
              <label style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, marginBottom: 8 }}>
                Prix (FCFA) *
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  className="input-field"
                  type="number"
                  placeholder="Ex: 5000"
                  value={form.price}
                  onChange={e => set('price', e.target.value)}
                  style={{ paddingRight: 60 }}
                />
                <span style={{
                  position: 'absolute',
                  right: 14,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 600,
                  fontSize: 13,
                  color: 'var(--color-text-3)',
                }}>
                  FCFA
                </span>
              </div>
              {form.price && (
                <div style={{ marginTop: 4, fontSize: 12, color: 'var(--color-primary)', fontWeight: 600 }}>
                  ≈ {new Intl.NumberFormat('fr-FR').format(parseInt(form.price))} FCFA
                </div>
              )}
            </div>

            <div style={{ background: 'white', borderRadius: 'var(--radius-md)', padding: 20, marginBottom: 16 }}>
              <label style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, marginBottom: 8 }}>
                Quartier à Douala *
              </label>
              <div style={{ position: 'relative' }}>
                <select
                  className="input-field"
                  value={form.location}
                  onChange={e => set('location', e.target.value)}
                  style={{ appearance: 'none', paddingRight: 40 }}
                >
                  <option value="">Choisir un quartier...</option>
                  {DOUALA_QUARTIERS.map(q => (
                    <option key={q} value={q}>{q}</option>
                  ))}
                </select>
                <ChevronDown size={16} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-3)', pointerEvents: 'none' }} />
              </div>
            </div>

            {['livres', 'vetements', 'electronique'].includes(form.category) && (
              <div style={{ background: 'white', borderRadius: 'var(--radius-md)', padding: 20 }}>
                <label style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, marginBottom: 12 }}>
                  État de l'article
                </label>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {CONDITIONS.map(c => (
                    <button
                      key={c.id}
                      onClick={() => set('condition', c.id)}
                      style={{
                        background: form.condition === c.id ? `${c.color}15` : 'var(--color-surface-3)',
                        border: `2px solid ${form.condition === c.id ? c.color : 'transparent'}`,
                        borderRadius: 999,
                        padding: '6px 14px',
                        fontFamily: 'var(--font-display)',
                        fontWeight: 600,
                        fontSize: 13,
                        color: form.condition === c.id ? c.color : 'var(--color-text-2)',
                        cursor: 'pointer',
                        transition: 'all 0.15s',
                      }}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* STEP 3: Description & Photos */}
        {step === 3 && (
          <div className="page-enter">
            <div style={{ background: 'white', borderRadius: 'var(--radius-md)', padding: 20, marginBottom: 16 }}>
              <label style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, marginBottom: 8 }}>
                Description
              </label>
              <textarea
                className="input-field"
                rows={5}
                placeholder="Décrivez votre article ou service : état, caractéristiques, conditions de vente..."
                value={form.description}
                onChange={e => set('description', e.target.value)}
                style={{ resize: 'none', lineHeight: 1.6 }}
              />
            </div>

            <div style={{ background: 'white', borderRadius: 'var(--radius-md)', padding: 20 }}>
              <label style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, marginBottom: 12 }}>
                Photos (max 3)
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
                {form.images.map((img, i) => (
                  <div key={i} style={{ position: 'relative', paddingTop: '100%', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
                    <img src={img} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                    <button
                      onClick={() => setForm(f => ({ ...f, images: f.images.filter((_, j) => j !== i) }))}
                      style={{
                        position: 'absolute',
                        top: 4,
                        right: 4,
                        background: 'rgba(0,0,0,0.6)',
                        border: 'none',
                        borderRadius: '50%',
                        width: 22,
                        height: 22,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        color: 'white',
                      }}
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))}
                {form.images.length < 3 && (
                  <button
                    style={{
                      paddingTop: '100%',
                      position: 'relative',
                      background: 'var(--color-surface-3)',
                      border: '2px dashed var(--color-border)',
                      borderRadius: 'var(--radius-sm)',
                      cursor: 'pointer',
                    }}
                  >
                    <div style={{
                      position: 'absolute',
                      inset: 0,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 4,
                    }}>
                      <Camera size={20} color="var(--color-text-3)" />
                      <span style={{ fontSize: 10, color: 'var(--color-text-3)', fontFamily: 'var(--font-display)', fontWeight: 600 }}>
                        Ajouter
                        <input
                        type="file"
                        accept="image/*"
                        onChange={handleAddPhoto}
                        />
                      </span>
                    </div>
                  </button>
                )}
              </div>
              <p style={{ fontSize: 11, color: 'var(--color-text-3)', marginTop: 8 }}>
                💡 Les annonces avec photos reçoivent 3× plus de contacts
              </p>
            </div>
          </div>
        )}

        {/* Navigation buttons */}
        <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
          {step > 1 && (
            <button
              onClick={() => setStep(s => s - 1)}
              style={{
                flex: 1,
                background: 'var(--color-surface)',
                border: '1.5px solid var(--color-border)',
                borderRadius: 'var(--radius-sm)',
                padding: 14,
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                fontSize: 15,
                cursor: 'pointer',
                color: 'var(--color-text)',
              }}
            >
              ← Retour
            </button>
          )}

          {step < 3 ? (
            <button
              onClick={() => setStep(s => s + 1)}
              disabled={step === 1 ? !isStep1Valid : !isStep2Valid}
              className="btn-primary"
              style={{
                flex: 2,
                justifyContent: 'center',
                padding: 14,
                fontSize: 15,
                opacity: (step === 1 ? !isStep1Valid : !isStep2Valid) ? 0.4 : 1,
              }}
            >
              Continuer →
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="btn-primary"
              style={{ flex: 2, justifyContent: 'center', padding: 14, fontSize: 15 }}
            >
              {loading ? (
                <>
                  <span style={{ display: 'inline-block', width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
                  Publication...
                </>
              ) : (
                '🚀 Publier l\'annonce'
              )}
            </button>
          )}
        </div>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
