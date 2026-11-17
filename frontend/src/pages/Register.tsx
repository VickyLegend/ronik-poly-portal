import { useState } from 'react'
import { authApi, ApiError } from '../lib/api'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import Logo from '../components/Logo'

// ─── Types ────────────────────────────────────────────────────────────────────

interface OLevel {
  subject: string
  grade: string
  year: string
}

interface FormData {
  // Step 1 — Personal
  surname: string
  firstName: string
  middleName: string
  dob: string
  gender: string
  maritalStatus: string
  stateOfOrigin: string
  lga: string
  religion: string
  nationality: string

  // Step 2 — Academic
  admissionType: string
  entryYear: string
  admissionNumber: string
  jambRegNumber: string
  jambScore: string
  faculty: string
  department: string
  programme: string
  olevels: OLevel[]

  // Step 3 — Contact
  phone: string
  altPhone: string
  email: string
  address: string
  stateOfResidence: string
  city: string
  nokName: string
  nokRelationship: string
  nokPhone: string
  nokEmail: string
  nokAddress: string

  // Step 4 — Passport
  passportFile: File | null
  passportPreview: string

  // Step 5 — Account
  password: string
  confirmPassword: string
}

// ─── Step metadata ────────────────────────────────────────────────────────────

const STEPS = [
  { label: 'Personal information',   hint: 'Name, DOB, gender, state of origin' },
  { label: 'Academic details',       hint: "Programme, admission & O'level info" },
  { label: 'Contact & next of kin',  hint: 'Phone, address, emergency contact' },
  { label: 'Passport photo',         hint: 'Upload a clear photograph' },
  { label: 'Create account & pay',   hint: 'Set password + ₦35,000 acceptance fee' },
]

// ─── Helpers ──────────────────────────────────────────────────────────────────

const nigerianStates = [
  'Abia','Adamawa','Akwa Ibom','Anambra','Bauchi','Bayelsa','Benue','Borno',
  'Cross River','Delta','Ebonyi','Edo','Ekiti','Enugu','FCT','Gombe','Imo',
  'Jigawa','Kaduna','Kano','Katsina','Kebbi','Kogi','Kwara','Lagos','Nasarawa',
  'Niger','Ogun','Ondo','Osun','Oyo','Plateau','Rivers','Sokoto','Taraba',
  'Yobe','Zamfara',
]

const grades = ['A1','B2','B3','C4','C5','C6','D7','E8','F9']
const years  = ['2024','2023','2022','2021','2020','2019']

function passwordStrength(pw: string): { level: number; label: string; color: string } {
  if (!pw) return { level: 0, label: '', color: '#E0E0E0' }
  let score = 0
  if (pw.length >= 8)              score++
  if (/[A-Z]/.test(pw))           score++
  if (/[0-9]/.test(pw))           score++
  if (/[^A-Za-z0-9]/.test(pw))    score++
  const map = [
    { level: 1, label: 'Weak',   color: '#C62828' },
    { level: 2, label: 'Fair',   color: '#F9A825' },
    { level: 3, label: 'Good',   color: '#F9A825' },
    { level: 4, label: 'Strong', color: '#1B5E20' },
  ]
  return map[score - 1] || { level: 1, label: 'Weak', color: '#C62828' }
}

// ─── Shared field components ──────────────────────────────────────────────────

const fieldStyle: React.CSSProperties = {
  display: 'flex', flexDirection: 'column', gap: 5,
}
const labelStyle: React.CSSProperties = {
  fontSize: 11.5, fontWeight: 600, color: '#424242',
  textTransform: 'uppercase', letterSpacing: '0.04em',
}
const inputStyle: React.CSSProperties = {
  height: 40, border: '1px solid #E0E0E0', borderRadius: 8,
  padding: '0 12px', fontSize: 13.5, color: '#1A1A1A',
  background: '#fff', outline: 'none', fontFamily: 'inherit',
}
const inputFilledStyle: React.CSSProperties = {
  ...inputStyle, background: '#F9FBF9', borderColor: '#C8E6C9',
}
const selectStyle: React.CSSProperties = {
  ...inputStyle,
  appearance: 'none' as const,
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23757575' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`,
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'right 12px center',
  paddingRight: 32,
  cursor: 'pointer',
}
const selectFilledStyle: React.CSSProperties = {
  ...selectStyle, background: `#F9FBF9 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23757575' d='M6 8L1 3h10z'/%3E%3C/svg%3E") no-repeat right 12px center`,
  borderColor: '#C8E6C9',
}
const hintStyle: React.CSSProperties = {
  fontSize: 11, color: '#9E9E9E', marginTop: 2,
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function Register() {
  const navigate = useNavigate()
  const { setAuth } = useAuth()
  const [step, setStep] = useState(1)
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async () => {
    setSubmitError('')
    if (!form.email || !form.password) {
      setSubmitError('Email and password are required.')
      return
    }
    if (form.password !== form.confirmPassword) {
      setSubmitError('Passwords do not match.')
      return
    }
    setSubmitting(true)
    try {
      const data = await authApi.register({
        email:           form.email,
        password:        form.password,
        first_name:      form.firstName,
        last_name:       form.surname,
        matric_number:   form.admissionNumber,
        department:      form.department,
        faculty:         form.faculty,
        programme:       form.programme,
        entry_year:      form.entryYear,
        phone:           form.phone,
        gender:          form.gender,
        state_of_origin: form.stateOfOrigin,
        passport_photo:  form.passportFile,
      })
      setAuth(data.user, data.access, data.refresh)
      navigate('/student/dashboard')
    } catch (err) {
      setSubmitError(err instanceof ApiError ? err.message : 'Registration failed. Please try again.')
      setSubmitting(false)
    }
  }

  const [form, setForm] = useState<FormData>({
    surname: '', firstName: '', middleName: '', dob: '',
    gender: '', maritalStatus: 'Single', stateOfOrigin: '', lga: '',
    religion: '', nationality: 'Nigerian',
    admissionType: 'UTME / JAMB', entryYear: '2024', admissionNumber: '',
    jambRegNumber: '', jambScore: '', faculty: '', department: '', programme: 'National Diploma (ND)',
    olevels: [
      { subject: '', grade: 'A1', year: '2023' },
      { subject: '', grade: 'A1', year: '2023' },
    ],
    phone: '', altPhone: '', email: '', address: '',
    stateOfResidence: '', city: '',
    nokName: '', nokRelationship: 'Mother', nokPhone: '', nokEmail: '', nokAddress: '',
    passportFile: null, passportPreview: '',
    password: '', confirmPassword: '',
  })

  const set = (field: keyof FormData, value: unknown) =>
    setForm(prev => ({ ...prev, [field]: value }))

  const setOLevel = (index: number, key: keyof OLevel, value: string) =>
    setForm(prev => {
      const olevels = [...prev.olevels]
      olevels[index] = { ...olevels[index], [key]: value }
      return { ...prev, olevels }
    })

  const addOLevel = () =>
    setForm(prev => ({
      ...prev,
      olevels: [...prev.olevels, { subject: '', grade: 'A1', year: '2023' }],
    }))

  const removeOLevel = (index: number) =>
    setForm(prev => ({
      ...prev,
      olevels: prev.olevels.filter((_, i) => i !== index),
    }))

  const handlePassport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    set('passportFile', file)
    const reader = new FileReader()
    reader.onload = ev => set('passportPreview', ev.target?.result as string)
    reader.readAsDataURL(file)
  }

  // ── Sidebar ────────────────────────────────────────────────────────────────

  const Sidebar = () => (
    <aside style={{
      width: 260, background: '#1B5E20',
      display: 'flex', flexDirection: 'column',
      position: 'fixed', top: 0, left: 0, bottom: 0, zIndex: 100,
    }}>
      {/* Brand */}
      <div style={{ padding: '1.25rem 1.1rem 1rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
          <Logo size={36} />
          <div>
            <div style={{ color: '#fff', fontSize: 13, fontWeight: 600 }}>Ronik Polytechnic</div>
            <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 10, marginTop: 1 }}>Student Registration</div>
          </div>
        </div>
        <span style={{
          display: 'inline-block',
          background: 'rgba(255,255,255,0.1)',
          color: 'rgba(255,255,255,0.65)',
          fontSize: 10.5, padding: '3px 10px', borderRadius: 20,
        }}>2024 / 2025 Academic Session</span>
      </div>

      {/* Steps */}
      <div style={{ flex: 1, padding: '1.25rem 0.85rem', overflowY: 'auto' }}>
        {STEPS.map((s, i) => {
          const n = i + 1
          const done   = n < step
          const active = n === step
          return (
            <div key={n} style={{
              display: 'flex', alignItems: 'flex-start', gap: 10,
              padding: '7px 8px', borderRadius: 8,
              position: 'relative',
              marginBottom: 2,
            }}>
              {/* Connector line */}
              {n < STEPS.length && (
                <div style={{
                  position: 'absolute', left: 21, top: 36,
                  width: 2, height: 18,
                  background: 'rgba(255,255,255,0.15)',
                }} />
              )}

              {/* Bubble */}
              <div style={{
                width: 28, height: 28, borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 12, fontWeight: 700, flexShrink: 0, zIndex: 1,
                background: done ? '#F9A825' : active ? '#fff' : 'rgba(255,255,255,0.12)',
                color:      done ? '#3E2000' : active ? '#1B5E20' : 'rgba(255,255,255,0.35)',
              }}>
                {done ? '✓' : n}
              </div>

              {/* Text */}
              <div style={{ paddingTop: 3 }}>
                <div style={{
                  fontSize: 12.5, lineHeight: 1.3,
                  color: done ? 'rgba(255,255,255,0.65)' : active ? '#fff' : 'rgba(255,255,255,0.35)',
                  fontWeight: active ? 600 : 400,
                }}>{s.label}</div>
                <div style={{
                  fontSize: 10.5, marginTop: 2,
                  color: done ? 'rgba(255,255,255,0.35)' : active ? 'rgba(255,255,255,0.55)' : 'rgba(255,255,255,0.22)',
                }}>{s.hint}</div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Sign in link */}
      <div style={{
        padding: '0.9rem 1.1rem',
        borderTop: '1px solid rgba(255,255,255,0.1)',
        textAlign: 'center',
        fontSize: 12,
        color: 'rgba(255,255,255,0.45)',
      }}>
        Already have an account?{' '}
        <span
          onClick={() => navigate('/login')}
          style={{ color: '#F9A825', fontWeight: 500, cursor: 'pointer' }}
        >Sign in</span>
      </div>
    </aside>
  )

  // ── Topbar ─────────────────────────────────────────────────────────────────

  const Topbar = () => (
    <header style={{
      background: '#fff', borderBottom: '1px solid #E0E0E0',
      padding: '0.9rem 2rem',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      position: 'sticky', top: 0, zIndex: 50,
    }}>
      <div>
        <div style={{ fontSize: 15, fontWeight: 600 }}>{STEPS[step - 1].label}</div>
        <div style={{ fontSize: 12, color: '#616161', marginTop: 2 }}>
          Complete all 5 steps to activate your student account
        </div>
      </div>
      <span style={{
        background: '#E8F5E9', color: '#1B5E20',
        fontSize: 11, fontWeight: 700,
        padding: '5px 14px', borderRadius: 20,
      }}>Step {step} of 5</span>
    </header>
  )

  // ── Nav buttons ────────────────────────────────────────────────────────────

  const NavRow = ({ onBack, onNext, nextLabel = 'Save & continue →' }: {
    onBack?: () => void
    onNext: () => void
    nextLabel?: string
  }) => (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      marginTop: '1.75rem', paddingTop: '1.25rem',
      borderTop: '1px solid #F0F0F0',
    }}>
      {onBack ? (
        <button onClick={onBack} style={{
          background: 'transparent', border: '1px solid #E0E0E0',
          borderRadius: 8, padding: '10px 22px',
          fontSize: 13, fontWeight: 500, color: '#616161',
          cursor: 'pointer', fontFamily: 'inherit',
        }}>← Back</button>
      ) : (
        <span style={{ fontSize: 12, color: '#9E9E9E' }}>
          Fields marked <span style={{ color: '#C62828' }}>*</span> are required
        </span>
      )}
      <button onClick={onNext} style={{
        background: '#1B5E20', border: 'none',
        borderRadius: 8, padding: '10px 26px',
        fontSize: 13, fontWeight: 600, color: '#fff',
        cursor: 'pointer', fontFamily: 'inherit',
      }}>{nextLabel}</button>
    </div>
  )

  // ── Section label ──────────────────────────────────────────────────────────

  const SectionLabel = ({ children }: { children: React.ReactNode }) => (
    <div style={{
      fontSize: 11, fontWeight: 700, color: '#9E9E9E',
      textTransform: 'uppercase', letterSpacing: '0.07em',
      marginBottom: 14, marginTop: '1.5rem',
      paddingBottom: 8, borderBottom: '1px solid #F5F5F5',
    }}>{children}</div>
  )

  // ── Progress bar ───────────────────────────────────────────────────────────

  const ProgressBar = () => (
    <div style={{ height: 4, background: '#E0E0E0', borderRadius: 2, marginBottom: '1.75rem', overflow: 'hidden' }}>
      <div style={{
        height: '100%', background: '#1B5E20', borderRadius: 2,
        width: `${(step / 5) * 100}%`, transition: 'width 0.3s',
      }} />
    </div>
  )

  // ── Form card wrapper ──────────────────────────────────────────────────────

  const formCardStyle: React.CSSProperties = {
    background: '#fff', border: '1px solid #E0E0E0',
    borderRadius: 12, padding: '2rem 2.25rem', maxWidth: 780,
  }

  const grid2: React.CSSProperties = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }
  const grid3: React.CSSProperties = { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginBottom: 16 }
  const grid1: React.CSSProperties = { display: 'grid', gridTemplateColumns: '1fr', gap: 16, marginBottom: 16 }

  // ══════════════════════════════════════════════════════════════════════════
  // STEP 1 — Personal information
  // ══════════════════════════════════════════════════════════════════════════

  const Step1 = () => (
    <div style={formCardStyle}>
      <SectionLabel>Full name</SectionLabel>
      <div style={grid3}>
        <div style={fieldStyle}>
          <label style={labelStyle}>Surname <span style={{ color: '#C62828' }}>*</span></label>
          <input style={form.surname ? inputFilledStyle : inputStyle} value={form.surname}
            onChange={e => set('surname', e.target.value)} placeholder="e.g. Adebayo" />
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>First name <span style={{ color: '#C62828' }}>*</span></label>
          <input style={form.firstName ? inputFilledStyle : inputStyle} value={form.firstName}
            onChange={e => set('firstName', e.target.value)} placeholder="e.g. Samuel" />
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Middle name</label>
          <input style={form.middleName ? inputFilledStyle : inputStyle} value={form.middleName}
            onChange={e => set('middleName', e.target.value)} placeholder="Optional" />
        </div>
      </div>

      <SectionLabel>Personal details</SectionLabel>
      <div style={grid3}>
        <div style={fieldStyle}>
          <label style={labelStyle}>Date of birth <span style={{ color: '#C62828' }}>*</span></label>
          <input type="date" style={form.dob ? inputFilledStyle : inputStyle} value={form.dob}
            onChange={e => set('dob', e.target.value)} />
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Gender <span style={{ color: '#C62828' }}>*</span></label>
          <select style={form.gender ? selectFilledStyle : selectStyle} value={form.gender}
            onChange={e => set('gender', e.target.value)}>
            <option value="">Select...</option>
            <option>Male</option>
            <option>Female</option>
          </select>
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Marital status</label>
          <select style={selectFilledStyle} value={form.maritalStatus}
            onChange={e => set('maritalStatus', e.target.value)}>
            <option>Single</option>
            <option>Married</option>
            <option>Other</option>
          </select>
        </div>
      </div>

      <div style={grid2}>
        <div style={fieldStyle}>
          <label style={labelStyle}>State of origin <span style={{ color: '#C62828' }}>*</span></label>
          <select style={form.stateOfOrigin ? selectFilledStyle : selectStyle} value={form.stateOfOrigin}
            onChange={e => set('stateOfOrigin', e.target.value)}>
            <option value="">Select state...</option>
            {nigerianStates.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Local government area <span style={{ color: '#C62828' }}>*</span></label>
          <input style={form.lga ? inputFilledStyle : inputStyle} value={form.lga}
            onChange={e => set('lga', e.target.value)} placeholder="Enter your LGA" />
        </div>
      </div>

      <div style={grid2}>
        <div style={fieldStyle}>
          <label style={labelStyle}>Religion</label>
          <select style={selectFilledStyle} value={form.religion}
            onChange={e => set('religion', e.target.value)}>
            <option value="">Prefer not to say</option>
            <option>Christianity</option>
            <option>Islam</option>
            <option>Traditional</option>
            <option>Other</option>
          </select>
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Nationality <span style={{ color: '#C62828' }}>*</span></label>
          <select style={selectFilledStyle} value={form.nationality}
            onChange={e => set('nationality', e.target.value)}>
            <option>Nigerian</option>
            <option>Other</option>
          </select>
        </div>
      </div>

      <NavRow onNext={() => setStep(2)} />
    </div>
  )

  // ══════════════════════════════════════════════════════════════════════════
  // STEP 2 — Academic details
  // ══════════════════════════════════════════════════════════════════════════

  const Step2 = () => (
    <div style={formCardStyle}>
      <SectionLabel>Admission information</SectionLabel>
      <div style={grid3}>
        <div style={fieldStyle}>
          <label style={labelStyle}>Admission type <span style={{ color: '#C62828' }}>*</span></label>
          <select style={selectFilledStyle} value={form.admissionType}
            onChange={e => set('admissionType', e.target.value)}>
            <option>UTME / JAMB</option>
            <option>Direct Entry</option>
            <option>Transfer</option>
          </select>
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Entry year <span style={{ color: '#C62828' }}>*</span></label>
          <select style={selectFilledStyle} value={form.entryYear}
            onChange={e => set('entryYear', e.target.value)}>
            {['2024','2023','2022'].map(y => <option key={y}>{y}</option>)}
          </select>
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Admission number <span style={{ color: '#C62828' }}>*</span></label>
          <input style={form.admissionNumber ? inputFilledStyle : inputStyle} value={form.admissionNumber}
            onChange={e => set('admissionNumber', e.target.value)} placeholder="e.g. RON/ND/2024/0001" />
        </div>
      </div>

      <div style={grid2}>
        <div style={fieldStyle}>
          <label style={labelStyle}>JAMB registration number</label>
          <input style={form.jambRegNumber ? inputFilledStyle : inputStyle} value={form.jambRegNumber}
            onChange={e => set('jambRegNumber', e.target.value)} placeholder="e.g. 20248765432AB" />
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>JAMB score</label>
          <input style={form.jambScore ? inputFilledStyle : inputStyle} value={form.jambScore}
            onChange={e => set('jambScore', e.target.value)} placeholder="e.g. 241" />
        </div>
      </div>

      <SectionLabel>Programme</SectionLabel>
      <div style={grid3}>
        <div style={fieldStyle}>
          <label style={labelStyle}>Faculty / School <span style={{ color: '#C62828' }}>*</span></label>
          <select style={form.faculty ? selectFilledStyle : selectStyle} value={form.faculty}
            onChange={e => set('faculty', e.target.value)}>
            <option value="">Select faculty...</option>
            <option>School of Computing</option>
            <option>School of Engineering</option>
            <option>School of Business</option>
            <option>School of Science</option>
          </select>
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Department <span style={{ color: '#C62828' }}>*</span></label>
          <input style={form.department ? inputFilledStyle : inputStyle} value={form.department}
            onChange={e => set('department', e.target.value)} placeholder="e.g. Computer Science" />
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Programme <span style={{ color: '#C62828' }}>*</span></label>
          <select style={selectFilledStyle} value={form.programme}
            onChange={e => set('programme', e.target.value)}>
            <option>National Diploma (ND)</option>
            <option>Higher National Diploma (HND)</option>
          </select>
        </div>
      </div>

      <SectionLabel>O'level results</SectionLabel>

      {/* Column headers */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 90px 90px 32px', gap: 10, marginBottom: 8, paddingBottom: 6, borderBottom: '1px solid #F5F5F5' }}>
        {['Subject', 'Grade', 'Year', ''].map((h, i) => (
          <div key={i} style={{ fontSize: 11, fontWeight: 600, color: '#9E9E9E', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{h}</div>
        ))}
      </div>

      {form.olevels.map((ol, i) => (
        <div key={i} style={{ display: 'grid', gridTemplateColumns: '2fr 90px 90px 32px', gap: 10, marginBottom: 8, alignItems: 'center' }}>
          <input
            style={ol.subject ? inputFilledStyle : inputStyle}
            value={ol.subject}
            onChange={e => setOLevel(i, 'subject', e.target.value)}
            placeholder={`Subject ${i + 1}`}
          />
          <select style={ol.subject ? selectFilledStyle : selectStyle} value={ol.grade}
            onChange={e => setOLevel(i, 'grade', e.target.value)}>
            {grades.map(g => <option key={g}>{g}</option>)}
          </select>
          <select style={ol.subject ? selectFilledStyle : selectStyle} value={ol.year}
            onChange={e => setOLevel(i, 'year', e.target.value)}>
            {years.map(y => <option key={y}>{y}</option>)}
          </select>
          {form.olevels.length > 2 ? (
            <button onClick={() => removeOLevel(i)} style={{
              width: 32, height: 40, border: '1px solid #E0E0E0', borderRadius: 6,
              background: '#fff', color: '#9E9E9E', fontSize: 18, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>×</button>
          ) : <div />}
        </div>
      ))}

      {form.olevels.length < 9 && (
        <button onClick={addOLevel} style={{
          fontSize: 12.5, color: '#1B5E20', fontWeight: 500,
          cursor: 'pointer', border: 'none', background: 'none',
          padding: '2px 0', marginTop: 4, fontFamily: 'inherit',
        }}>+ Add another subject</button>
      )}

      <NavRow onBack={() => setStep(1)} onNext={() => setStep(3)} />
    </div>
  )

  // ══════════════════════════════════════════════════════════════════════════
  // STEP 3 — Contact & next of kin
  // ══════════════════════════════════════════════════════════════════════════

  const Step3 = () => (
    <div style={formCardStyle}>
      <SectionLabel>Contact information</SectionLabel>
      <div style={grid2}>
        <div style={fieldStyle}>
          <label style={labelStyle}>Phone number <span style={{ color: '#C62828' }}>*</span></label>
          <input type="tel" style={form.phone ? inputFilledStyle : inputStyle} value={form.phone}
            onChange={e => set('phone', e.target.value)} placeholder="e.g. 08012345678" />
          <span style={hintStyle}>Must be active — this is your login fallback</span>
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Alternate phone</label>
          <input type="tel" style={form.altPhone ? inputFilledStyle : inputStyle} value={form.altPhone}
            onChange={e => set('altPhone', e.target.value)} placeholder="Optional" />
        </div>
      </div>

      <div style={grid1}>
        <div style={fieldStyle}>
          <label style={labelStyle}>Email address <span style={{ color: '#C62828' }}>*</span></label>
          <input type="email" style={form.email ? inputFilledStyle : inputStyle} value={form.email}
            onChange={e => set('email', e.target.value)} placeholder="e.g. samuel@gmail.com" />
          <span style={hintStyle}>A verification link will be sent here</span>
        </div>
      </div>

      <div style={grid1}>
        <div style={fieldStyle}>
          <label style={labelStyle}>Residential address <span style={{ color: '#C62828' }}>*</span></label>
          <textarea
            style={{ ...inputStyle, height: 72, padding: '10px 12px', resize: 'vertical' } as React.CSSProperties}
            value={form.address}
            onChange={e => set('address', e.target.value)}
            placeholder="Enter your full home address..."
          />
        </div>
      </div>

      <div style={grid2}>
        <div style={fieldStyle}>
          <label style={labelStyle}>State of residence <span style={{ color: '#C62828' }}>*</span></label>
          <select style={form.stateOfResidence ? selectFilledStyle : selectStyle} value={form.stateOfResidence}
            onChange={e => set('stateOfResidence', e.target.value)}>
            <option value="">Select state...</option>
            {nigerianStates.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>City / Town <span style={{ color: '#C62828' }}>*</span></label>
          <input style={form.city ? inputFilledStyle : inputStyle} value={form.city}
            onChange={e => set('city', e.target.value)} placeholder="e.g. Abeokuta" />
        </div>
      </div>

      <SectionLabel>Next of kin / Emergency contact</SectionLabel>
      <div style={grid2}>
        <div style={fieldStyle}>
          <label style={labelStyle}>Full name <span style={{ color: '#C62828' }}>*</span></label>
          <input style={form.nokName ? inputFilledStyle : inputStyle} value={form.nokName}
            onChange={e => set('nokName', e.target.value)} placeholder="e.g. Mrs. Adebayo Folake" />
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Relationship <span style={{ color: '#C62828' }}>*</span></label>
          <select style={selectFilledStyle} value={form.nokRelationship}
            onChange={e => set('nokRelationship', e.target.value)}>
            <option>Mother</option>
            <option>Father</option>
            <option>Guardian</option>
            <option>Sibling</option>
            <option>Spouse</option>
            <option>Other</option>
          </select>
        </div>
      </div>

      <div style={grid2}>
        <div style={fieldStyle}>
          <label style={labelStyle}>Phone number <span style={{ color: '#C62828' }}>*</span></label>
          <input type="tel" style={form.nokPhone ? inputFilledStyle : inputStyle} value={form.nokPhone}
            onChange={e => set('nokPhone', e.target.value)} placeholder="e.g. 07098765432" />
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Email address</label>
          <input type="email" style={form.nokEmail ? inputFilledStyle : inputStyle} value={form.nokEmail}
            onChange={e => set('nokEmail', e.target.value)} placeholder="Optional" />
        </div>
      </div>

      <div style={grid1}>
        <div style={fieldStyle}>
          <label style={labelStyle}>Next of kin address</label>
          <textarea
            style={{ ...inputStyle, height: 72, padding: '10px 12px', resize: 'vertical' } as React.CSSProperties}
            value={form.nokAddress}
            onChange={e => set('nokAddress', e.target.value)}
            placeholder="Enter next of kin's address..."
          />
        </div>
      </div>

      <NavRow onBack={() => setStep(2)} onNext={() => setStep(4)} />
    </div>
  )

  // ══════════════════════════════════════════════════════════════════════════
  // STEP 4 — Passport photo
  // ══════════════════════════════════════════════════════════════════════════

  const Step4 = () => (
    <div style={formCardStyle}>
      <SectionLabel>Upload passport photograph</SectionLabel>

      {form.passportPreview ? (
        /* Preview state */
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 24, marginBottom: 20 }}>
          <img src={form.passportPreview} alt="Passport preview" style={{
            width: 160, height: 160, objectFit: 'cover',
            borderRadius: 12, border: '2px solid #C8E6C9',
          }} />
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#1B5E20', marginBottom: 4 }}>✓ Photo uploaded</div>
            <div style={{ fontSize: 12.5, color: '#616161', marginBottom: 12 }}>{form.passportFile?.name}</div>
            <label style={{
              display: 'inline-block',
              background: '#fff', border: '1px solid #E0E0E0',
              borderRadius: 8, padding: '8px 16px',
              fontSize: 12.5, fontWeight: 500, cursor: 'pointer', color: '#424242',
            }}>
              Change photo
              <input type="file" accept="image/jpeg,image/png" onChange={handlePassport} style={{ display: 'none' }} />
            </label>
          </div>
        </div>
      ) : (
        /* Upload zone */
        <label style={{
          display: 'block',
          border: '2px dashed #C8E6C9', borderRadius: 12,
          background: '#F9FBF9', padding: '2.5rem 2rem',
          textAlign: 'center', cursor: 'pointer',
          marginBottom: 16,
        }}>
          <div style={{ fontSize: 36, marginBottom: 10 }}>🖼️</div>
          <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>Drag & drop your photo here</div>
          <div style={{ fontSize: 12, color: '#616161', marginBottom: 12 }}>or click to browse from your device</div>
          <span style={{
            display: 'inline-block',
            background: '#1B5E20', color: '#fff',
            fontSize: 12.5, fontWeight: 600,
            padding: '8px 20px', borderRadius: 8,
          }}>Choose photo</span>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 20, flexWrap: 'wrap', marginTop: 16 }}>
            {['JPEG or PNG only', 'Max 2MB', 'Min. 300×300px', 'Light background'].map(r => (
              <span key={r} style={{ fontSize: 11.5, color: '#9E9E9E', display: 'flex', alignItems: 'center', gap: 5 }}>
                <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#9E9E9E', display: 'inline-block' }} />
                {r}
              </span>
            ))}
          </div>
          <input type="file" accept="image/jpeg,image/png" onChange={handlePassport} style={{ display: 'none' }} />
        </label>
      )}

      {/* Guidelines */}
      <div style={{ background: '#F9FBF9', border: '1px solid #C8E6C9', borderRadius: 12, padding: '1rem 1.25rem' }}>
        <div style={{ fontSize: 12.5, fontWeight: 600, color: '#1B5E20', marginBottom: 6 }}>📋 Photo guidelines</div>
        <ul style={{ fontSize: 12, color: '#616161', paddingLeft: 16, lineHeight: 1.9 }}>
          <li>Recent photo taken within the last 6 months</li>
          <li>Full face visible, looking straight at the camera</li>
          <li>Neutral expression, mouth closed</li>
          <li>No hats or caps; hijab must not cover the face</li>
          <li>This photo will appear on your student ID card and all official documents</li>
        </ul>
      </div>

      <NavRow onBack={() => setStep(3)} onNext={() => setStep(5)} />
    </div>
  )

  // ══════════════════════════════════════════════════════════════════════════
  // STEP 5 — Create account & pay
  // ══════════════════════════════════════════════════════════════════════════

  const Step5 = () => {
    const strength = passwordStrength(form.password)
    const pwMatch  = form.password && form.confirmPassword && form.password === form.confirmPassword

    return (
      <div style={formCardStyle}>
        <SectionLabel>Set account password</SectionLabel>
        <div style={grid2}>
          <div style={fieldStyle}>
            <label style={labelStyle}>Password <span style={{ color: '#C62828' }}>*</span></label>
            <input type="password" style={form.password ? inputFilledStyle : inputStyle} value={form.password}
              onChange={e => set('password', e.target.value)} placeholder="Minimum 8 characters" />
            {form.password && (
              <>
                <div style={{ height: 4, background: '#E0E0E0', borderRadius: 2, marginTop: 6, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${(strength.level / 4) * 100}%`, background: strength.color, borderRadius: 2, transition: 'width .3s' }} />
                </div>
                <span style={{ ...hintStyle, color: strength.color }}>Password strength: {strength.label}</span>
              </>
            )}
          </div>
          <div style={fieldStyle}>
            <label style={labelStyle}>Confirm password <span style={{ color: '#C62828' }}>*</span></label>
            <input type="password" style={form.confirmPassword ? inputFilledStyle : inputStyle} value={form.confirmPassword}
              onChange={e => set('confirmPassword', e.target.value)} placeholder="Re-enter your password" />
            {form.confirmPassword && (
              <span style={{ ...hintStyle, color: pwMatch ? '#1B5E20' : '#C62828' }}>
                {pwMatch ? '✓ Passwords match' : '✗ Passwords do not match'}
              </span>
            )}
          </div>
        </div>

        <div style={{ background: '#F4F6F8', borderRadius: 8, padding: '10px 14px', fontSize: 12, color: '#616161', marginBottom: 8 }}>
          Password must be at least 8 characters with one uppercase letter, one number and one symbol.
        </div>

        {/* Divider */}
        <div style={{ borderTop: '1px solid #F0F0F0', margin: '1.5rem 0' }} />

        <SectionLabel>Acceptance fee payment</SectionLabel>

        {/* Gold info box */}
        <div style={{
          background: '#FFFDE7', border: '1px solid #FFE082',
          borderRadius: 12, padding: '1.25rem 1.5rem', marginBottom: '1.25rem',
        }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: '#F57F17', marginBottom: 4 }}>
            Acceptance fee — required to activate your account
          </div>
          <div style={{ fontSize: 24, fontWeight: 700, color: '#F57F17', margin: '8px 0 4px' }}>₦35,000</div>
          <div style={{ fontSize: 12.5, color: '#795548' }}>
            Your student account and admission will not be confirmed until this payment is made. You will receive a receipt immediately after payment.
          </div>
        </div>

        {/* Payment summary */}
        <div style={{ background: '#fff', border: '1px solid #E0E0E0', borderRadius: 12, padding: '1.25rem 1.5rem' }}>
          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12 }}>Payment summary</div>
          {[
            { label: 'Acceptance fee', amount: '₦35,000.00' },
            { label: 'Processing fee (Flutterwave)', amount: '₦350.00' },
          ].map(row => (
            <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '7px 0', borderBottom: '1px solid #F5F5F5' }}>
              <span style={{ color: '#616161' }}>{row.label}</span>
              <span style={{ fontWeight: 600 }}>{row.amount}</span>
            </div>
          ))}
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, padding: '10px 0', fontWeight: 700 }}>
            <span>Total</span>
            <span style={{ color: '#1B5E20' }}>₦35,350.00</span>
          </div>

          {/* Flutterwave button */}
          <button style={{
            width: '100%', background: '#F5A623', border: 'none',
            borderRadius: 8, padding: 13,
            fontSize: 14, fontWeight: 700, color: '#fff',
            cursor: 'pointer', fontFamily: 'inherit',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            marginTop: '1rem',
          }}>
            🔒 Pay ₦35,350 with Flutterwave
          </button>

          <div style={{ textAlign: 'center', marginTop: 8, fontSize: 11, color: '#9E9E9E' }}>
            Secured by Flutterwave · Your card details are never stored
          </div>
        </div>

        {submitError && (
          <div style={{ background: 'var(--red-bg)', color: 'var(--red)', fontSize: 12, padding: '8px 12px', borderRadius: 8, marginTop: '1rem' }}>
            {submitError}
          </div>
        )}
        <NavRow
          onBack={() => setStep(4)}
          onNext={handleSubmit}
          nextLabel={submitting ? 'Creating account…' : 'Complete registration →'}
        />
      </div>
    )
  }

  // ── Render ─────────────────────────────────────────────────────────────────

  const stepComponents: Record<number, React.ReactNode> = {
    1: <Step1 />,
    2: <Step2 />,
    3: <Step3 />,
    4: <Step4 />,
    5: <Step5 />,
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      <main style={{ marginLeft: 260, flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Topbar />
        <div style={{ padding: '2rem', flex: 1 }}>
          <ProgressBar />
          {stepComponents[step]}
        </div>
      </main>
    </div>
  )
}