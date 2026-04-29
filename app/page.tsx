'use client';
import { useState } from 'react';

const s = {
  nav: { background: 'var(--surface)', borderBottom: '1px solid var(--border)', padding: '0 24px', display: 'flex', alignItems: 'center', height: 56, position: 'sticky', top: 0, zIndex: 10, boxShadow: 'var(--shadow)' } as React.CSSProperties,
  logo: { fontSize: 16, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 } as React.CSSProperties,
  dot: { width: 9, height: 9, borderRadius: '50%', background: 'var(--blue)' } as React.CSSProperties,
  container: { maxWidth: 720, margin: '0 auto', padding: '40px 24px' } as React.CSSProperties,
  card: { background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 24, marginBottom: 20, boxShadow: 'var(--shadow)' } as React.CSSProperties,
  sectionTitle: { fontSize: 13, fontWeight: 600, textTransform: 'uppercase' as const, letterSpacing: '0.06em', color: 'var(--text3)', marginBottom: 16 },
  grid2: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 } as React.CSSProperties,
  grid3: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 } as React.CSSProperties,
  group: { marginBottom: 14 } as React.CSSProperties,
  label: { display: 'block', fontSize: 13, fontWeight: 500, color: 'var(--text2)', marginBottom: 5 } as React.CSSProperties,
  input: { width: '100%', padding: '9px 12px', border: '1px solid var(--border2)', borderRadius: 'var(--radius-sm)', fontSize: 14, background: 'var(--surface)', color: 'var(--text)', outline: 'none' } as React.CSSProperties,
  select: { width: '100%', padding: '9px 12px', border: '1px solid var(--border2)', borderRadius: 'var(--radius-sm)', fontSize: 14, background: 'var(--surface)', color: 'var(--text)', outline: 'none' } as React.CSSProperties,
  btnPrimary: { width: '100%', padding: '13px', background: 'var(--blue)', color: '#fff', border: 'none', borderRadius: 'var(--radius-sm)', fontSize: 15, fontWeight: 500, cursor: 'pointer' } as React.CSSProperties,
  required: { color: 'var(--red)', marginLeft: 2 },
};

const STATES = ['Alabama','Alaska','Arizona','Arkansas','California','Colorado','Connecticut','Delaware','Florida','Georgia','Hawaii','Idaho','Illinois','Indiana','Iowa','Kansas','Kentucky','Louisiana','Maine','Maryland','Massachusetts','Michigan','Minnesota','Mississippi','Missouri','Montana','Nebraska','Nevada','New Hampshire','New Jersey','New Mexico','New York','North Carolina','North Dakota','Ohio','Oklahoma','Oregon','Pennsylvania','Rhode Island','South Carolina','South Dakota','Tennessee','Texas','Utah','Vermont','Virginia','Washington','West Virginia','Wisconsin','Wyoming'];

export default function FormPage() {
  const [form, setForm] = useState({
    // Basic info (from PDF)
    full_name: '', dob: '', license_number: '', state_issued: '',
    policy_number: '', insurance_company: '', years_insured: '',
    // Violation history (from PDF)
    at_fault_accidents: '0', minor_violations: '0',
    major_violations: 'No', coverage_lapse: 'No',
    // Extra evaluation fields
    years_licensed: '', dui_history: 'No', sr22_required: 'No',
    last_accident_date: '', vehicle_type: '', annual_mileage: '',
    policy_status: 'Active', driver_status: 'Rated',
    multi_car_policy: 'No', defensive_driving_course: 'No',
    // Signature
    applicant_signature: '', submission_date: new Date().toISOString().split('T')[0],
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submissionId, setSubmissionId] = useState('');

  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (!form.full_name || !form.dob || !form.license_number || !form.policy_number || !form.state_issued) {
      setError('Please fill in all required fields marked with *');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Submission failed');
      setSubmissionId(data.submission_id);
      setSubmitted(true);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div>
        <nav style={s.nav}>
          <div style={s.logo}><div style={s.dot} />GDD Submission Form</div>
        </nav>
        <div style={s.container}>
          <div style={{ ...s.card, textAlign: 'center', padding: '48px 24px', borderColor: '#a8dfc8', background: '#fafffb' }}>
            <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--green-bg)', margin: '0 auto 18px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#1D9E75" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 8, letterSpacing: '-0.02em' }}>Submission successful!</h2>
            <p style={{ fontSize: 14, color: 'var(--text2)', marginBottom: 8 }}>Your Good Driver Discount application has been received.</p>
            <p style={{ fontSize: 13, color: 'var(--text3)', marginBottom: 24 }}>Submission ID: <strong style={{ color: 'var(--text)', fontFamily: 'monospace' }}>{submissionId}</strong></p>
            <div style={{ background: 'var(--surface2)', borderRadius: 8, padding: '14px 20px', fontSize: 13, color: 'var(--text2)', marginBottom: 24, textAlign: 'left' }}>
              <strong style={{ color: 'var(--text)' }}>What happens next:</strong>
              <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div>✅ Your details have been securely stored</div>
                <div>🔍 An underwriter will review your driving record</div>
                <div>📧 You will receive a decision within 24 hours</div>
              </div>
            </div>
            <button onClick={() => { setSubmitted(false); setForm({ full_name: '', dob: '', license_number: '', state_issued: '', policy_number: '', insurance_company: '', years_insured: '', at_fault_accidents: '0', minor_violations: '0', major_violations: 'No', coverage_lapse: 'No', years_licensed: '', dui_history: 'No', sr22_required: 'No', last_accident_date: '', vehicle_type: '', annual_mileage: '', policy_status: 'Active', driver_status: 'Rated', multi_car_policy: 'No', defensive_driving_course: 'No', applicant_signature: '', submission_date: new Date().toISOString().split('T')[0] }); }} style={{ padding: '10px 24px', borderRadius: 6, border: '1px solid var(--border2)', background: 'var(--surface)', cursor: 'pointer', fontSize: 14 }}>
              Submit another application
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <nav style={s.nav}>
        <div style={s.logo}><div style={s.dot} />GDD Submission Form</div>
        <div style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--text3)' }}>Good Driver Discount Application</div>
      </nav>
      <div style={s.container}>
        <h1 style={{ fontSize: 24, fontWeight: 600, letterSpacing: '-0.02em', marginBottom: 4 }}>Good Driver Discount Application</h1>
        <p style={{ fontSize: 14, color: 'var(--text2)', marginBottom: 28 }}>Please fill in all your details accurately. This information will be used to evaluate your eligibility for the Good Driver Discount.</p>

        <form onSubmit={handleSubmit}>

          {/* SECTION 1 — Personal Info */}
          <div style={s.card}>
            <div style={s.sectionTitle}>Personal Information</div>
            <div style={s.grid2}>
              <div style={s.group}>
                <label style={s.label}>Full name <span style={s.required}>*</span></label>
                <input style={s.input} type="text" placeholder="e.g. John Smith" value={form.full_name} onChange={e => set('full_name', e.target.value)} />
              </div>
              <div style={s.group}>
                <label style={s.label}>Date of birth <span style={s.required}>*</span></label>
                <input style={s.input} type="date" value={form.dob} onChange={e => set('dob', e.target.value)} />
              </div>
              <div style={s.group}>
                <label style={s.label}>Driver license number <span style={s.required}>*</span></label>
                <input style={s.input} type="text" placeholder="e.g. DL-MH-001-A1" value={form.license_number} onChange={e => set('license_number', e.target.value)} />
              </div>
              <div style={s.group}>
                <label style={s.label}>State issued <span style={s.required}>*</span></label>
                <select style={s.select} value={form.state_issued} onChange={e => set('state_issued', e.target.value)}>
                  <option value="">Select state...</option>
                  {STATES.map(st => <option key={st} value={st}>{st}</option>)}
                </select>
              </div>
              <div style={s.group}>
                <label style={s.label}>Years licensed</label>
                <input style={s.input} type="number" min="0" max="60" placeholder="e.g. 8" value={form.years_licensed} onChange={e => set('years_licensed', e.target.value)} />
              </div>
              <div style={s.group}>
                <label style={s.label}>Annual mileage (approx.)</label>
                <select style={s.select} value={form.annual_mileage} onChange={e => set('annual_mileage', e.target.value)}>
                  <option value="">Select range...</option>
                  <option>Under 5,000 miles</option>
                  <option>5,000 – 10,000 miles</option>
                  <option>10,000 – 15,000 miles</option>
                  <option>15,000 – 20,000 miles</option>
                  <option>Over 20,000 miles</option>
                </select>
              </div>
            </div>
          </div>

          {/* SECTION 2 — Policy Info */}
          <div style={s.card}>
            <div style={s.sectionTitle}>Policy Information</div>
            <div style={s.grid2}>
              <div style={s.group}>
                <label style={s.label}>Policy number <span style={s.required}>*</span></label>
                <input style={s.input} type="text" placeholder="e.g. POL-2024-001234" value={form.policy_number} onChange={e => set('policy_number', e.target.value)} />
              </div>
              <div style={s.group}>
                <label style={s.label}>Insurance company</label>
                <input style={s.input} type="text" placeholder="e.g. SafeDrive Insurance" value={form.insurance_company} onChange={e => set('insurance_company', e.target.value)} />
              </div>
              <div style={s.group}>
                <label style={s.label}>Years insured with company</label>
                <input style={s.input} type="number" min="0" max="60" placeholder="e.g. 5" value={form.years_insured} onChange={e => set('years_insured', e.target.value)} />
              </div>
              <div style={s.group}>
                <label style={s.label}>Current policy status</label>
                <select style={s.select} value={form.policy_status} onChange={e => set('policy_status', e.target.value)}>
                  <option>Active</option>
                  <option>Cancelled</option>
                  <option>Lapsed</option>
                  <option>Pending Cancel</option>
                </select>
              </div>
              <div style={s.group}>
                <label style={s.label}>Driver status on policy</label>
                <select style={s.select} value={form.driver_status} onChange={e => set('driver_status', e.target.value)}>
                  <option>Rated</option>
                  <option>Excluded</option>
                  <option>Listed-only</option>
                </select>
              </div>
              <div style={s.group}>
                <label style={s.label}>Vehicle type</label>
                <select style={s.select} value={form.vehicle_type} onChange={e => set('vehicle_type', e.target.value)}>
                  <option value="">Select type...</option>
                  <option>Sedan</option>
                  <option>SUV / Crossover</option>
                  <option>Truck / Pickup</option>
                  <option>Sports Car</option>
                  <option>Minivan</option>
                  <option>Motorcycle</option>
                  <option>Electric Vehicle</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
            <div style={s.grid3}>
              <div style={s.group}>
                <label style={s.label}>Multi-car policy?</label>
                <select style={s.select} value={form.multi_car_policy} onChange={e => set('multi_car_policy', e.target.value)}>
                  <option>No</option><option>Yes</option>
                </select>
              </div>
              <div style={s.group}>
                <label style={s.label}>Coverage lapse in past 3 yrs?</label>
                <select style={s.select} value={form.coverage_lapse} onChange={e => set('coverage_lapse', e.target.value)}>
                  <option>No</option><option>Yes</option>
                </select>
              </div>
              <div style={s.group}>
                <label style={s.label}>Defensive driving course?</label>
                <select style={s.select} value={form.defensive_driving_course} onChange={e => set('defensive_driving_course', e.target.value)}>
                  <option>No</option><option>Yes</option>
                </select>
              </div>
            </div>
          </div>

          {/* SECTION 3 — Violation History */}
          <div style={s.card}>
            <div style={s.sectionTitle}>Driving Violation History (Last 36 Months)</div>
            <div style={s.grid2}>
              <div style={s.group}>
                <label style={s.label}>At-fault accidents</label>
                <select style={s.select} value={form.at_fault_accidents} onChange={e => set('at_fault_accidents', e.target.value)}>
                  {['0','1','2','3','4','5+'].map(v => <option key={v}>{v}</option>)}
                </select>
              </div>
              <div style={s.group}>
                <label style={s.label}>Minor violations (e.g. speeding &lt;15mph)</label>
                <select style={s.select} value={form.minor_violations} onChange={e => set('minor_violations', e.target.value)}>
                  {['0','1','2','3','4','5+'].map(v => <option key={v}>{v}</option>)}
                </select>
              </div>
              <div style={s.group}>
                <label style={s.label}>Major violations (reckless, speeding &gt;15mph)?</label>
                <select style={s.select} value={form.major_violations} onChange={e => set('major_violations', e.target.value)}>
                  <option>No</option><option>Yes</option>
                </select>
              </div>
              <div style={s.group}>
                <label style={s.label}>DUI / DWI history?</label>
                <select style={s.select} value={form.dui_history} onChange={e => set('dui_history', e.target.value)}>
                  <option>No</option><option>Yes</option>
                </select>
              </div>
              <div style={s.group}>
                <label style={s.label}>SR-22 required?</label>
                <select style={s.select} value={form.sr22_required} onChange={e => set('sr22_required', e.target.value)}>
                  <option>No</option><option>Yes</option>
                </select>
              </div>
              <div style={s.group}>
                <label style={s.label}>Date of last accident (if any)</label>
                <input style={s.input} type="date" value={form.last_accident_date} onChange={e => set('last_accident_date', e.target.value)} />
              </div>
            </div>
          </div>

          {/* SECTION 4 — Signature */}
          <div style={s.card}>
            <div style={s.sectionTitle}>Declaration & Signature</div>
            <div style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 14, lineHeight: 1.6, background: 'var(--surface2)', padding: '12px 16px', borderRadius: 8 }}>
              I declare that the information provided in this form is true, accurate, and complete to the best of my knowledge. I understand that providing false information may result in the cancellation of my policy.
            </div>
            <div style={s.grid2}>
              <div style={s.group}>
                <label style={s.label}>Applicant signature (type full name) <span style={s.required}>*</span></label>
                <input style={s.input} type="text" placeholder="Type your full name as signature" value={form.applicant_signature} onChange={e => set('applicant_signature', e.target.value)} />
              </div>
              <div style={s.group}>
                <label style={s.label}>Date</label>
                <input style={s.input} type="date" value={form.submission_date} onChange={e => set('submission_date', e.target.value)} />
              </div>
            </div>
          </div>

          {error && (
            <div style={{ background: 'var(--red-bg)', border: '1px solid #f5c6c2', color: 'var(--red-text)', padding: '12px 16px', borderRadius: 8, marginBottom: 16, fontSize: 13 }}>
              {error}
            </div>
          )}

          <button type="submit" disabled={submitting} style={{ ...s.btnPrimary, opacity: submitting ? 0.6 : 1 }}>
            {submitting ? 'Submitting...' : 'Submit GDD Application →'}
          </button>
        </form>
      </div>
    </div>
  );
}
