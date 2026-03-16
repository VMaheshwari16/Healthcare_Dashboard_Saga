import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styled from 'styled-components';
import { Tag, Tooltip } from 'antd';
import { submitPatientForm, flushOfflineQueue } from '../redux/actions';
import {
  theme, Card, CardHeader, CardTitle, CardBody,
  NetworkBadge, StatusDot, Spinner, AlertBox, fadeUp,
} from '../styles/theme';

// ─────────────────────────────────────────────────────────────────────────────
// STYLED COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────
const FormGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  @media (max-width: 600px) { grid-template-columns: 1fr; }
`;
const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
`;
const Label = styled.label`
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: ${theme.text3};
  font-family: ${theme.fontMono};
`;
const Input = styled.input`
  background: ${theme.bgCardAlt};
  border: 1px solid ${({ $error }) => $error ? theme.red : theme.border};
  border-radius: 6px;
  color: ${theme.text1};
  padding: 9px 12px;
  font-size: 13px;
  font-family: ${theme.fontBody};
  outline: none;
  transition: border-color 0.15s;
  width: 100%;
  &::placeholder { color: ${theme.text3}; }
  &:focus { border-color: ${({ $error }) => $error ? theme.red : theme.accent}; }
`;
const Select = styled.select`
  background: ${theme.bgCardAlt};
  border: 1px solid ${theme.border};
  border-radius: 6px;
  color: ${theme.text1};
  padding: 9px 12px;
  font-size: 13px;
  font-family: ${theme.fontBody};
  outline: none;
  width: 100%;
  transition: border-color 0.15s;
  &:focus { border-color: ${theme.accent}; }
  option { background: ${theme.bgCard}; }
`;
const FieldError = styled.span`
  font-size: 11px;
  color: ${theme.red};
  font-family: ${theme.fontMono};
`;
const SubmitBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 22px;
  border: none;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 700;
  font-family: ${theme.fontBody};
  cursor: ${({ disabled }) => disabled ? 'not-allowed' : 'pointer'};
  background: ${({ disabled }) =>
    disabled ? theme.border : `linear-gradient(135deg, ${theme.accent}, ${theme.accentDim})`};
  color: ${({ disabled }) => disabled ? theme.text3 : '#0A0F1E'};
  transition: all 0.15s;
  &:hover:not(:disabled) { filter: brightness(1.1); transform: translateY(-1px); }
`;
const QueueCard = styled.div`
  background: ${theme.bgCardAlt};
  border: 1px solid ${theme.amber};
  border-radius: 8px;
  overflow: hidden;
  animation: ${fadeUp} 0.25s ease;
`;
const QueueHeader = styled.div`
  padding: 10px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid ${theme.border};
  background: rgba(245,158,11,0.05);
`;
const QueueRow = styled.div`
  padding: 10px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid ${theme.border};
  animation: ${fadeUp} 0.2s ease;
  &:last-child { border-bottom: none; }
`;
const FlushBtn = styled.button`
  padding: 4px 10px;
  background: rgba(245,158,11,0.15);
  border: 1px solid ${theme.amber};
  border-radius: 4px;
  color: ${theme.amber};
  font-size: 11px;
  font-weight: 600;
  font-family: ${theme.fontMono};
  cursor: pointer;
  transition: all 0.15s;
  &:hover { background: rgba(245,158,11,0.3); }
`;

// ─────────────────────────────────────────────────────────────────────────────
// CONSTANTS
// ─────────────────────────────────────────────────────────────────────────────
const DOCTORS = [
  'Dr. Priya Menon',
  'Dr. Suresh Nair',
  'Dr. Anita Rao',
  'Dr. Vikram Singh',
  'Dr. Kavitha Devi',
];

const DISEASES = [
  'Type 2 Diabetes', 'Hypertension', 'Viral Fever', 'Dengue Fever',
  'Asthma', 'Kidney Stone', 'Migraine', 'Arthritis', 'Pneumonia',
  'Thyroid Disorder', 'Anaemia', 'Gastritis', 'Fracture', 'Other',
];

const EMPTY_FORM = { name: '', age: '', disease: '', doctorAssigned: '' };

// ─────────────────────────────────────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────────────────────────────────────
export default function PatientForm() {
  const dispatch     = useDispatch();
  const isOnline     = useSelector((s) => s.patients.isOnline);
  const submitting   = useSelector((s) => s.patients.formSubmitting);
  const formSuccess  = useSelector((s) => s.patients.formSuccess);
  const formError    = useSelector((s) => s.patients.formError);
  const offlineQueue = useSelector((s) => s.patients.offlineQueue);

  const [values, setValues]       = useState(EMPTY_FORM);
  const [touched, setTouched]     = useState({});
  const [showSuccess, setShowSuccess] = useState(false);

  // Show success banner then auto-hide
  useEffect(() => {
    if (formSuccess) {
      setShowSuccess(true);
      setValues(EMPTY_FORM);
      setTouched({});
      const t = setTimeout(() => setShowSuccess(false), 3500);
      return () => clearTimeout(t);
    }
  }, [formSuccess]);

  // ── Validation ─────────────────────────────────────────────────────────────
  const validate = (vals) => {
    const e = {};
    if (!vals.name.trim())                          e.name = 'Patient name is required';
    if (!vals.age || vals.age < 1 || vals.age > 120) e.age  = 'Enter a valid age (1–120)';
    if (!vals.disease)                              e.disease = 'Select a diagnosis';
    if (!vals.doctorAssigned)                       e.doctorAssigned = 'Assign a doctor';
    return e;
  };

  const errors  = validate(values);
  const isValid = Object.keys(errors).length === 0;

  const handleChange = (e) =>
    setValues({ ...values, [e.target.name]: e.target.value });

  const handleBlur = (e) =>
    setTouched({ ...touched, [e.target.name]: true });

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ name: true, age: true, disease: true, doctorAssigned: true });
    if (!isValid) return;
    dispatch(submitPatientForm({ ...values, age: Number(values.age) }));
  };

  return (
    <div>
      {/* ── Registration Form ──────────────────────────────────────────────── */}
      <Card>
        <CardHeader>
          <CardTitle>📋 Register New Patient</CardTitle>
          <NetworkBadge $online={isOnline}>
            <StatusDot $color={isOnline ? theme.green : theme.red} $pulse={!isOnline} />
            {isOnline ? 'Online' : 'Offline'}
          </NetworkBadge>
        </CardHeader>

        <CardBody>
          {/* Offline warning */}
          {!isOnline && (
            <AlertBox $type="offline">
              📡 You are <strong>offline</strong>. Submitting will queue the record in Redux —
              it will auto-sync when the network is restored.
            </AlertBox>
          )}

          {/* Success banner */}
          {showSuccess && (
            <AlertBox $type="success">
              ✅ Patient registered successfully!
            </AlertBox>
          )}

          {/* Error banner */}
          {formError && (
            <AlertBox $type="error">
              ❌ {formError}
            </AlertBox>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <FormGrid style={{ marginBottom: 14 }}>
              {/* Patient Name */}
              <FormGroup>
                <Label htmlFor="name">Patient Name *</Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="e.g. Arjun Sharma"
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  $error={touched.name && errors.name}
                />
                {touched.name && errors.name && <FieldError>{errors.name}</FieldError>}
              </FormGroup>

              {/* Age */}
              <FormGroup>
                <Label htmlFor="age">Age *</Label>
                <Input
                  id="age"
                  name="age"
                  type="number"
                  min={1}
                  max={120}
                  placeholder="e.g. 45"
                  value={values.age}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  $error={touched.age && errors.age}
                />
                {touched.age && errors.age && <FieldError>{errors.age}</FieldError>}
              </FormGroup>

              {/* Disease */}
              <FormGroup>
                <Label htmlFor="disease">Disease / Diagnosis *</Label>
                <Select
                  id="disease"
                  name="disease"
                  value={values.disease}
                  onChange={handleChange}
                  onBlur={handleBlur}
                >
                  <option value="">Select diagnosis…</option>
                  {DISEASES.map((d) => <option key={d} value={d}>{d}</option>)}
                </Select>
                {touched.disease && errors.disease && <FieldError>{errors.disease}</FieldError>}
              </FormGroup>

              {/* Doctor */}
              <FormGroup>
                <Label htmlFor="doctorAssigned">Doctor Assigned *</Label>
                <Select
                  id="doctorAssigned"
                  name="doctorAssigned"
                  value={values.doctorAssigned}
                  onChange={handleChange}
                  onBlur={handleBlur}
                >
                  <option value="">Select doctor…</option>
                  {DOCTORS.map((d) => <option key={d} value={d}>{d}</option>)}
                </Select>
                {touched.doctorAssigned && errors.doctorAssigned && (
                  <FieldError>{errors.doctorAssigned}</FieldError>
                )}
              </FormGroup>
            </FormGrid>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 4 }}>
              <SubmitBtn type="submit" disabled={submitting}>
                {submitting && <Spinner $size={14} />}
                {submitting
                  ? 'Submitting…'
                  : isOnline
                  ? '🚀 Submit Patient'
                  : '📬 Queue for Later'}
              </SubmitBtn>

              {!isOnline && (
                <span style={{ fontSize: 11, color: theme.amber, fontFamily: theme.fontMono }}>
                  Will be saved to offline queue
                </span>
              )}
            </div>
          </form>
        </CardBody>
      </Card>

      {/* ── Offline Queue Panel ───────────────────────────────────────────── */}
      {offlineQueue.length > 0 && (
        <QueueCard>
          <QueueHeader>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <StatusDot $color={theme.amber} $pulse />
              <span style={{ fontSize: 13, fontWeight: 600, color: theme.amber }}>
                Offline Queue ({offlineQueue.length})
              </span>
            </div>
            <Tooltip title="Manually flush queue to API (if online)">
              <FlushBtn onClick={() => dispatch(flushOfflineQueue())}>
                ⚡ Flush Now
              </FlushBtn>
            </Tooltip>
          </QueueHeader>

          {offlineQueue.map((item, i) => (
            <QueueRow key={i}>
              <div>
                <div style={{ fontWeight: 600, color: theme.text1, fontSize: 13 }}>
                  {item.name}
                </div>
                <div style={{
                  fontSize: 11, color: theme.text3,
                  fontFamily: theme.fontMono, marginTop: 2,
                }}>
                  Age: {item.age} · {item.disease} · {item.doctorAssigned}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <Tag color="orange">Queued</Tag>
                <div style={{ fontSize: 10, color: theme.text3, fontFamily: theme.fontMono, marginTop: 3 }}>
                  {new Date(item._queuedAt).toLocaleTimeString('en-IN')}
                </div>
              </div>
            </QueueRow>
          ))}

          <div style={{
            padding: '8px 16px',
            fontSize: 11,
            color: theme.text3,
            fontFamily: theme.fontMono,
            borderTop: `1px solid ${theme.border}`,
          }}>
            💡 Queue auto-syncs when internet is restored
          </div>
        </QueueCard>
      )}
    </div>
  );
}
