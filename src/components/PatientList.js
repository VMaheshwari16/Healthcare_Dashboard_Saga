import React, { useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styled from 'styled-components';
import { Tag, Tooltip } from 'antd';
import { fetchPatients, fetchPatientDetails } from '../redux/actions';
import {
  selectCurrentPagePatients,
  selectTotalPages,
  selectIsPageCached,
} from '../redux/reducer';
import {
  theme, Card, CardHeader, CardTitle, CardBody,
  Spinner, SkeletonRow, fadeUp,
} from '../styles/theme';

// ─────────────────────────────────────────────────────────────────────────────
// STYLED COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────
const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;
const Th = styled.th`
  padding: 9px 14px;
  text-align: left;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${theme.text3};
  border-bottom: 1px solid ${theme.border};
  background: ${theme.bgCardAlt};
  font-family: ${theme.fontMono};
  white-space: nowrap;
`;
const Tr = styled.tr`
  border-bottom: 1px solid ${theme.border};
  cursor: pointer;
  transition: background 0.1s;
  animation: ${fadeUp} 0.2s ease;

  &:hover td { background: rgba(0,201,167,0.04); }
  &:last-child td { border-bottom: none; }
  ${({ $selected }) => $selected && `
    td { background: rgba(0,201,167,0.08) !important; }
    td:first-child { border-left: 3px solid ${theme.accent}; }
  `}
`;
const Td = styled.td`
  padding: 11px 14px;
  color: ${theme.text2};
  font-size: 13px;
  vertical-align: middle;
`;
const PatientName = styled.span`
  font-weight: 600;
  color: ${theme.text1};
  font-size: 13px;
`;
const PatientSub = styled.span`
  font-family: ${theme.fontMono};
  font-size: 10px;
  color: ${theme.text3};
  display: block;
  margin-top: 2px;
`;
const PaginationBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  padding: 12px 20px;
  border-top: 1px solid ${theme.border};
  background: ${theme.bgCardAlt};
`;
const PageBtn = styled.button`
  padding: 5px 12px;
  border-radius: 6px;
  border: 1px solid ${({ $active, disabled }) =>
    disabled ? theme.border : $active ? theme.accent : theme.border};
  background: ${({ $active }) => $active ? theme.accentGlow : 'transparent'};
  color: ${({ $active, disabled }) =>
    disabled ? theme.text3 : $active ? theme.accent : theme.text2};
  font-size: 12px;
  font-family: ${theme.fontMono};
  font-weight: ${({ $active }) => $active ? 600 : 400};
  cursor: ${({ disabled }) => disabled ? 'not-allowed' : 'pointer'};
  transition: all 0.15s;
  position: relative;

  &:hover:not(:disabled) {
    border-color: ${theme.accent};
    color: ${theme.accent};
  }
`;
const CachedDot = styled.span`
  position: absolute;
  top: -4px;
  right: -4px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: ${theme.green};
  box-shadow: 0 0 4px ${theme.green};
`;
const PageInfo = styled.span`
  font-size: 11px;
  color: ${theme.text3};
  font-family: ${theme.fontMono};
`;
const CacheBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 10px;
  font-family: ${theme.fontMono};
  font-weight: 500;
  background: rgba(16,185,129,0.1);
  color: ${theme.green};
  border: 1px solid ${theme.green};
`;
const LoadingCenter = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 36px;
`;
const EmptyState = styled.div`
  text-align: center;
  padding: 40px;
  color: ${theme.text3};
  font-size: 13px;
`;
const RetryBtn = styled.button`
  margin-top: 12px;
  padding: 6px 16px;
  background: ${theme.accentGlow};
  border: 1px solid ${theme.accent};
  color: ${theme.accent};
  border-radius: 6px;
  cursor: pointer;
  font-size: 12px;
  font-family: ${theme.fontBody};
  transition: all 0.15s;
  &:hover { filter: brightness(1.15); }
`;
const WardChip = styled.span`
  font-family: ${theme.fontMono};
  font-size: 11px;
  background: rgba(59,130,246,0.1);
  color: ${theme.blue};
  padding: 2px 7px;
  border-radius: 4px;
`;

// ─────────────────────────────────────────────────────────────────────────────
// STATUS TAG COLOUR MAP
// ─────────────────────────────────────────────────────────────────────────────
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
export default function PatientList() {
  const dispatch       = useDispatch();
  const patients       = useSelector(selectCurrentPagePatients);
  const totalPages     = useSelector(selectTotalPages);
  const currentPage    = useSelector((s) => s.patients.currentPage);
  const loading        = useSelector((s) => s.patients.loadingPatients);
  const error          = useSelector((s) => s.patients.patientsError);
  const totalPatients  = useSelector((s) => s.patients.totalPatients);
  const pageCache      = useSelector((s) => s.patients.pageCache);
  const selectedId     = useSelector((s) => s.patients.selectedPatient?.id);
  const isNextCached   = useSelector((s) => selectIsPageCached(s, currentPage + 1));

  // Load page 1 on mount
  useEffect(() => {
    dispatch(fetchPatients(1));
  }, [dispatch]);

  const goToPage = useCallback((page) => {
    if (page < 1 || page > totalPages) return;
    dispatch(fetchPatients(page));
  }, [dispatch, totalPages]);

  const handleRowClick = (patient) => {
    dispatch(fetchPatientDetails(patient.id));
  };

  const cachedPages      = Object.keys(pageCache).map(Number);
  const cachedPagesCount = cachedPages.length;

  // ── Loading skeleton (first load) ─────────────────────────────────────────
  if (loading && patients.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>🏥 Patient Registry</CardTitle>
        </CardHeader>
        <CardBody>
          <LoadingCenter>
            <Spinner $size={28} />
            <span style={{ fontSize: 12, color: theme.text3, fontFamily: theme.fontMono }}>
              Fetching patient records…
            </span>
          </LoadingCenter>
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} style={{ marginBottom: 14 }}>
              <SkeletonRow $w={`${50 + i * 8}%`} />
              <SkeletonRow $w="35%" />
            </div>
          ))}
        </CardBody>
      </Card>
    );
  }

  // ── Error state ───────────────────────────────────────────────────────────
  if (error && patients.length === 0) {
    return (
      <Card>
        <CardHeader><CardTitle>🏥 Patient Registry</CardTitle></CardHeader>
        <EmptyState>
          <div style={{ fontSize: 32, marginBottom: 8 }}>⚠️</div>
          <div style={{ color: theme.red }}>{error}</div>
          <RetryBtn onClick={() => dispatch(fetchPatients(currentPage))}>
            🔄 Retry
          </RetryBtn>
        </EmptyState>
      </Card>
    );
  }

  return (
    <Card>
      {/* Header */}
      <CardHeader>
        <CardTitle>
          🏥 Patient Registry
          {loading && <Spinner $size={14} />}
        </CardTitle>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <Tooltip title={`Cached pages: [${cachedPages.join(', ')}]`}>
            <CacheBadge>
              📦 {cachedPagesCount} page{cachedPagesCount !== 1 ? 's' : ''} cached
            </CacheBadge>
          </Tooltip>
          <span style={{ fontSize: 11, color: theme.text3, fontFamily: theme.fontMono }}>
            {totalPatients} total patients
          </span>
        </div>
      </CardHeader>

      {/* Table */}
      <Table>
        <thead>
          <tr>
            <Th>#</Th>
            <Th>Patient</Th>
            <Th>Age</Th>
            <Th>Disease</Th>
            <Th>Doctor</Th>
            <Th>Ward</Th>
            <Th>Status</Th>
          </tr>
        </thead>
        <tbody>
          {patients.length === 0 ? (
            <tr>
              <td colSpan={7}>
                <EmptyState>No patients on this page.</EmptyState>
              </td>
            </tr>
          ) : (
            patients.map((p) => (
              <Tr
                key={p.id}
                $selected={p.id === selectedId}
                onClick={() => handleRowClick(p)}
              >
                <Td>
                  <span style={{ fontFamily: theme.fontMono, fontSize: 11, color: theme.text3 }}>
                    {String(p.id).padStart(3, '0')}
                  </span>
                </Td>
                <Td>
                  <PatientName>{p.name}</PatientName>
                  <PatientSub>🩸 {p.bloodGroup}</PatientSub>
                </Td>
                <Td style={{ color: theme.text1 }}>{p.age} y</Td>
                <Td>{p.disease}</Td>
                <Td style={{ color: theme.blue, fontSize: 12 }}>{p.doctorAssigned}</Td>
                <Td><WardChip>{p.ward}</WardChip></Td>
                <Td>
                  <Tag color={STATUS_COLOR[p.status] || 'default'}>{p.status}</Tag>
                </Td>
              </Tr>
            ))
          )}
        </tbody>
      </Table>

      {/* Pagination */}
      <PaginationBar>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexWrap: 'wrap' }}>
          <PageBtn
            disabled={currentPage <= 1 || loading}
            onClick={() => goToPage(currentPage - 1)}
          >
            ← Prev
          </PageBtn>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <Tooltip
              key={p}
              title={pageCache[p] ? `Page ${p} – cached ⚡` : `Page ${p} – will fetch`}
            >
              <PageBtn
                $active={p === currentPage}
                onClick={() => goToPage(p)}
                style={{ minWidth: 32 }}
              >
                {p}
                {pageCache[p] && p !== currentPage && <CachedDot />}
              </PageBtn>
            </Tooltip>
          ))}

          <PageBtn
            disabled={currentPage >= totalPages || loading}
            onClick={() => goToPage(currentPage + 1)}
          >
            Next →
          </PageBtn>
        </div>

        <PageInfo>
          Page {currentPage} / {totalPages || '…'}
          {isNextCached && currentPage < totalPages && (
            <span style={{ marginLeft: 8, color: theme.green }}>
              · Next page pre-loaded ⚡
            </span>
          )}
        </PageInfo>
      </PaginationBar>
    </Card>
  );
}
