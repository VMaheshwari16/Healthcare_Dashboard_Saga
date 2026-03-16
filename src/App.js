import React, { useState } from 'react';
import { Provider, useSelector } from 'react-redux';
import styled from 'styled-components';
import store from './redux/store';
import PatientList    from './components/PatientList';
import PatientDetails from './components/PatientDetails';
import PatientForm    from './components/PatientForm';
import {
  GlobalStyle, theme,
  AppShell, Topbar, Sidebar, SidebarItem,
  SidebarSection, SidebarInfo, MainArea,
  NetworkBadge, StatusDot, FeatureCallout, Breadcrumb, GridMain,
} from './styles/theme';

// ─────────────────────────────────────────────────────────────────────────────
// TOPBAR STYLED BITS
// ─────────────────────────────────────────────────────────────────────────────
const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;
const LogoMark = styled.div`
  width: 30px;
  height: 30px;
  background: linear-gradient(135deg, ${theme.accent}, ${theme.blue});
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 15px;
`;
const LogoText = styled.span`
  font-family: ${theme.fontDisplay};
  font-size: 19px;
  font-weight: 600;
  letter-spacing: -0.03em;
`;
const LogoSub = styled.span`
  font-size: 10px;
  color: ${theme.text3};
  font-family: ${theme.fontMono};
  letter-spacing: 0.1em;
  text-transform: uppercase;
  display: block;
  margin-top: -2px;
`;
const TopRight = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;
const Pill = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-family: ${theme.fontMono};
  font-weight: 600;
`;
const QueuePill = styled(Pill)`
  background: rgba(245,158,11,0.1);
  border: 1px solid ${theme.amber};
  color: ${theme.amber};
`;
const CachePill = styled(Pill)`
  background: rgba(16,185,129,0.08);
  border: 1px solid ${theme.green};
  color: ${theme.green};
`;
const UserChip = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 12px;
  color: ${theme.text2};
`;
const Avatar = styled.div`
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: linear-gradient(135deg, ${theme.blue}, ${theme.accentDim});
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
`;

// ─────────────────────────────────────────────────────────────────────────────
// INNER DASHBOARD (inside Provider)
// ─────────────────────────────────────────────────────────────────────────────
function Dashboard() {
  const [view, setView] = useState('patients');

  const isOnline      = useSelector((s) => s.patients.isOnline);
  const offlineQueue  = useSelector((s) => s.patients.offlineQueue);
  const pageCache     = useSelector((s) => s.patients.pageCache);
  const cachedCount   = Object.keys(pageCache).length;

  return (
    <AppShell>
      <GlobalStyle />

      {/* ── Topbar ─────────────────────────────────────────────────────────── */}
      <Topbar>
        <Logo>
          <LogoMark>⚕️</LogoMark>
          <div>
            <LogoText>MedCore</LogoText>
            <LogoSub>Hospital Management</LogoSub>
          </div>
        </Logo>

        <TopRight>
          {offlineQueue.length > 0 && (
            <QueuePill>📬 {offlineQueue.length} queued</QueuePill>
          )}
          {cachedCount > 0 && (
            <CachePill>⚡ {cachedCount} page{cachedCount > 1 ? 's' : ''} cached</CachePill>
          )}
          <NetworkBadge $online={isOnline}>
            <StatusDot $color={isOnline ? theme.green : theme.red} $pulse={!isOnline} />
            {isOnline ? 'Connected' : 'Offline'}
          </NetworkBadge>
          <UserChip>
            <Avatar>👨‍⚕️</Avatar>
            Dr. Admin
          </UserChip>
        </TopRight>
      </Topbar>

      {/* ── Sidebar ────────────────────────────────────────────────────────── */}
      <Sidebar>
        <SidebarSection>Navigation</SidebarSection>
        <SidebarItem $active={view === 'patients'} onClick={() => setView('patients')}>
          🏥 Patient List
        </SidebarItem>
        <SidebarItem $active={view === 'register'} onClick={() => setView('register')}>
          📋 Register Patient
        </SidebarItem>

        <SidebarSection $mt={16}>Features Active</SidebarSection>
        <SidebarInfo>
          <span style={{ color: theme.accent, fontWeight: 600 }}>✦ Redux Saga</span>
          <br />① Pagination + prefetch
          <br />② Offline queue + retry
          <br />③ takeLatest cancellation
        </SidebarInfo>

        <SidebarSection $mt={12}>Redux DevTools</SidebarSection>
        <SidebarInfo>
          Open browser DevTools<br />
          → Redux tab to inspect:<br />
          · patients.pageCache<br />
          · patients.offlineQueue<br />
          · patients.isOnline<br />
          · patients.currentPage
        </SidebarInfo>

        <SidebarSection $mt={12}>Test Offline Mode</SidebarSection>
        <SidebarInfo>
          DevTools → Network tab<br />
          → set to "Offline"<br />
          → submit a form<br />
          → restore → watch sync
        </SidebarInfo>
      </Sidebar>

      {/* ── Main ───────────────────────────────────────────────────────────── */}
      <MainArea>

        {/* ─── PATIENT LIST VIEW ─────────────────────────────────────────── */}
        {view === 'patients' && (
          <>
            <Breadcrumb>MedCore / <span>Patient Registry</span></Breadcrumb>
            <FeatureCallout>
              <strong style={{ color: theme.accent }}>Feature 1 – Pagination + Prefetch:</strong>
              &nbsp;Clicking a page fetches it from API and caches it.
              Green dots on page buttons = cached ⚡ = instant from cache.
              The next page is silently pre-loaded in the background.
              <br />
              <strong style={{ color: theme.blue }}>Feature 3 – Request Cancellation:</strong>
              &nbsp;Click a patient row to load details. Rapidly clicking different patients
              cancels the previous in-flight request automatically via{' '}
              <code>takeLatest()</code> + <code>race(timeout)</code>.
            </FeatureCallout>
            <GridMain>
              <PatientList />
              <PatientDetails />
            </GridMain>
          </>
        )}

        {/* ─── REGISTER PATIENT VIEW ─────────────────────────────────────── */}
        {view === 'register' && (
          <>
            <Breadcrumb>MedCore / <span>Register Patient</span></Breadcrumb>
            <FeatureCallout>
              <strong style={{ color: theme.amber }}>Feature 2 – Offline Queue:</strong>
              &nbsp;When offline, form submissions are queued inside Redux
              (<code>offlineQueue[]</code>). The queue auto-flushes when the network returns.
              Failed submissions retry up to 3× with exponential back-off.
              <br />
              Toggle offline: Browser DevTools → Network tab → "Offline" preset.
            </FeatureCallout>
            <div style={{ maxWidth: 680 }}>
              <PatientForm />
            </div>
          </>
        )}

      </MainArea>
    </AppShell>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ROOT
// ─────────────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <Provider store={store}>
      <Dashboard />
    </Provider>
  );
}
