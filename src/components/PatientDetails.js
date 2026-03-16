import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styled from 'styled-components';
import { Tag } from 'antd';
import { clearPatientDetails } from '../redux/actions';
import {
  theme, Card, CardHeader, CardTitle, CardBody,
  Spinner, SkeletonRow, AlertBox, fadeUp,
} from '../styles/theme';

// ─────────────────────────────────────────────────────────────────────────────
// STYLED COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────
const Grid2 = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
`;
const InfoBlock = styled.div`
  background: ${theme.bgCardAlt};
  border: 1px solid ${theme.border};
  border-radius: 8px;
  padding: 10px 12px;
  animation: ${fadeUp} 0.2s ease;
`;
const InfoLabel = styled.div`
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: ${theme.text3};
  font-family: ${theme.fontMono};
  margin-bottom: 3px;
`;
const InfoValue = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: ${theme.text1};
`;
const VitalsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
  margin: 12px 0;
`;
const VitalCard = styled.div`
  background: ${theme.bgCardAlt};
  border: 1px solid ${theme.border};
  border-radius: 8px;
  padding: 10px;
  text-align: center;
  animation: ${fadeUp} 0.3s ease;
`;
const VitalValue = styled.div`
  font-size: 15px;
  font-weight: 600;
  color: ${theme.accent};
  font-family: ${theme.fontMono};
`;
const VitalLabel = styled.div`
  font-size: 10px;
  text-transform: uppercase;
  color: ${theme.text3};
  font-family: ${theme.fontMono};
  margin-top: 3px;
`;
const SectionLabel = styled.div`
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: ${theme.text3};
  font-family: ${theme.fontMono};
  padding: 8px 0 6px;
  border-top: 1px solid ${theme.border};
  margin-top: 10px;
`;
const MedChip = styled.span`
  display: inline-block;
  padding: 3px 10px;
  background: rgba(59,130,246,0.1);
  border: 1px solid ${theme.blue};
  border-radius: 12px;
  font-size: 11px;
  color: ${theme.blue};
  font-family: ${theme.fontMono};
  margin: 3px;
`;
const CloseBtn = styled.button`
  padding: 5px 10px;
  background: transparent;
  border: 1px solid ${theme.border};
  border-radius: 6px;
  color: ${theme.text3};
  font-size: 12px;
  cursor: pointer;
  transition: all 0.15s;
  font-family: ${theme.fontBody};
  &:hover { border-color: ${theme.red}; color: ${theme.red}; }
`;
const EmptyState = styled.div`
  padding: 36px 20px;
  text-align: center;
  color: ${theme.text3};
  font-size: 13px;
  line-height: 1.8;
`;
const NotesBox = styled.div`
  background: ${theme.bgCardAlt};
  border: 1px solid ${theme.border};
  border-radius: 6px;
  padding: 10px 12px;
  font-size: 12px;
  color: ${theme.text2};
  font-style: italic;
  line-height: 1.6;
`;

const STATUS_COLOR = {
  Admitted:   'blue',
  Outpatient: 'cyan',
  Critical:   'red',
  Stable:     'green',
  Discharged: 'default',
};

// ─────────────────────────────────────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────────────────────────────────────
export default function PatientDetails() {
  const dispatch  = useDispatch();
  const patient   = useSelector((s) => s.patients.selectedPatient);
  const loading   = useSelector((s) => s.patients.loadingDetails);
  const error     = useSelector((s) => s.patients.detailsError);

  // ── Empty (nothing selected) ───────────────────────────────────────────────
  if (!loading && !patient && !error) {
    return (
      <Card>
        <CardHeader><CardTitle>🔬 Patient Details</CardTitle></CardHeader>
        <EmptyState>
          <div style={{ fontSize: 36, marginBottom: 10 }}>👆</div>
          <div style={{ fontWeight: 600, color: theme.text2 }}>
            Select a patient to view details
          </div>
          <div style={{ fontSize: 11, marginTop: 8, color: theme.blue, fontFamily: theme.fontMono }}>
            Feature 3 active: switching patients<br/>
            cancels previous request (takeLatest)
          </div>
        </EmptyState>
      </Card>
    );
  }

  // ── Loading ───────────────────────────────────────────────────────────────
  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>🔬 Patient Details</CardTitle>
        </CardHeader>
        <CardBody>
          <AlertBox $type="info">
            <Spinner $size={12} />
            Fetching… switching patient will cancel this request via <strong>takeLatest()</strong>
          </AlertBox>
          <div style={{ display: 'flex', justifyContent: 'center', padding: '16px 0' }}>
            <Spinner $size={28} />
          </div>
          {[100, 70, 90, 55, 80, 60].map((w, i) => (
            <SkeletonRow key={i} $w={`${w}%`} />
          ))}
        </CardBody>
      </Card>
    );
  }

  // ── Error ─────────────────────────────────────────────────────────────────
  if (error) {
    return (
      <Card>
        <CardHeader><CardTitle>🔬 Patient Details</CardTitle></CardHeader>
        <CardBody>
          <AlertBox $type="error">⚠️ {error}</AlertBox>
        </CardBody>
      </Card>
    );
  }

  // ── Detail view ───────────────────────────────────────────────────────────
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          🔬 {patient.name}
          <Tag
            color={STATUS_COLOR[patient.status] || 'default'}
            style={{ marginLeft: 6, fontSize: 11 }}
          >
            {patient.status}
          </Tag>
        </CardTitle>
        <CloseBtn onClick={() => dispatch(clearPatientDetails())}>✕ Close</CloseBtn>
      </CardHeader>

      <CardBody>
        <Grid2>
          <InfoBlock>
            <InfoLabel>Patient ID</InfoLabel>
            <InfoValue style={{ fontFamily: theme.fontMono, color: theme.accent }}>
              #{String(patient.id).padStart(5, '0')}
            </InfoValue>
          </InfoBlock>
          <InfoBlock>
            <InfoLabel>Age / Blood Group</InfoLabel>
            <InfoValue>{patient.age} yrs · 🩸 {patient.bloodGroup}</InfoValue>
          </InfoBlock>
          <InfoBlock>
            <InfoLabel>Diagnosis</InfoLabel>
            <InfoValue style={{ fontSize: 13 }}>{patient.disease}</InfoValue>
          </InfoBlock>
          <InfoBlock>
            <InfoLabel>Attending Doctor</InfoLabel>
            <InfoValue style={{ fontSize: 13, color: theme.blue }}>{patient.doctorAssigned}</InfoValue>
          </InfoBlock>
          <InfoBlock>
            <InfoLabel>Ward</InfoLabel>
            <InfoValue>{patient.ward}</InfoValue>
          </InfoBlock>
          <InfoBlock>
            <InfoLabel>Admitted On</InfoLabel>
            <InfoValue style={{ fontSize: 12 }}>{patient.admittedOn}</InfoValue>
          </InfoBlock>
        </Grid2>

        <SectionLabel>Vitals</SectionLabel>
        <VitalsGrid>
          <VitalCard>
            <VitalValue>{patient.vitals?.bp}</VitalValue>
            <VitalLabel>Blood Pressure</VitalLabel>
          </VitalCard>
          <VitalCard>
            <VitalValue>{patient.vitals?.pulse}</VitalValue>
            <VitalLabel>Pulse</VitalLabel>
          </VitalCard>
          <VitalCard>
            <VitalValue>{patient.vitals?.temperature}</VitalValue>
            <VitalLabel>Temperature</VitalLabel>
          </VitalCard>
          <VitalCard>
            <VitalValue>{patient.vitals?.spo2}</VitalValue>
            <VitalLabel>SpO₂</VitalLabel>
          </VitalCard>
        </VitalsGrid>

        <SectionLabel>Current Medications</SectionLabel>
        <div style={{ marginBottom: 12 }}>
          {(patient.medications || []).map((med, i) => (
            <MedChip key={i}>{med}</MedChip>
          ))}
        </div>

        <SectionLabel>Clinical Notes</SectionLabel>
        <NotesBox>{patient.notes}</NotesBox>

        <AlertBox $type="info" style={{ marginTop: 14, marginBottom: 0 }}>
          ⚡ <strong>Feature 3:</strong> This request used <code>takeLatest()</code> + <code>race()</code>
          — rapidly clicking different patients cancels previous in-flight requests.
        </AlertBox>
      </CardBody>
    </Card>
  );
}
