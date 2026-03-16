import styled, { createGlobalStyle, keyframes, css } from 'styled-components';

// ─────────────────────────────────────────────────────────────────────────────
// DESIGN TOKENS
// ─────────────────────────────────────────────────────────────────────────────
export const theme = {
  bg:          '#0A0F1E',
  bgCard:      '#111827',
  bgCardAlt:   '#0D1525',
  border:      '#1E2D40',
  accent:      '#00C9A7',
  accentDim:   '#00967D',
  accentGlow:  'rgba(0,201,167,0.12)',
  blue:        '#3B82F6',
  red:         '#EF4444',
  amber:       '#F59E0B',
  green:       '#10B981',
  cyan:        '#06B6D4',
  text1:       '#F1F5F9',
  text2:       '#94A3B8',
  text3:       '#475569',
  fontDisplay: "'Fraunces', Georgia, serif",
  fontBody:    "'DM Sans', sans-serif",
  fontMono:    "'DM Mono', monospace",
};

// ─────────────────────────────────────────────────────────────────────────────
// KEYFRAMES
// ─────────────────────────────────────────────────────────────────────────────
export const fadeUp = keyframes`
  from { opacity:0; transform:translateY(10px); }
  to   { opacity:1; transform:translateY(0);    }
`;
export const spin = keyframes`
  to { transform:rotate(360deg); }
`;
export const pulse = keyframes`
  0%,100% { opacity:1;   }
  50%      { opacity:0.4; }
`;
export const shimmer = keyframes`
  0%   { background-position:-200% 0; }
  100% { background-position: 200% 0; }
`;

// ─────────────────────────────────────────────────────────────────────────────
// GLOBAL STYLES
// ─────────────────────────────────────────────────────────────────────────────
export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }

  body {
    background: ${theme.bg};
    color: ${theme.text1};
    font-family: ${theme.fontBody};
    font-size: 14px;
    min-height: 100vh;
    -webkit-font-smoothing: antialiased;
  }

  h1,h2,h3,h4,h5,h6 {
    font-family: ${theme.fontDisplay};
    font-weight: 600;
    letter-spacing: -0.02em;
    color: ${theme.text1};
  }

  ::-webkit-scrollbar        { width:4px; height:4px; }
  ::-webkit-scrollbar-track  { background:${theme.bgCard}; }
  ::-webkit-scrollbar-thumb  { background:${theme.border}; border-radius:4px; }

  code { font-family: ${theme.fontMono}; font-size:0.9em;
         background:rgba(59,130,246,0.1); padding:1px 5px; border-radius:3px; color:${theme.blue}; }
`;

// ─────────────────────────────────────────────────────────────────────────────
// LAYOUT
// ─────────────────────────────────────────────────────────────────────────────
export const AppShell = styled.div`
  display: grid;
  grid-template-columns: 240px 1fr;
  grid-template-rows: 56px 1fr;
  min-height: 100vh;
`;

export const Topbar = styled.header`
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  background: ${theme.bgCard};
  border-bottom: 1px solid ${theme.border};
  z-index: 100;
`;

export const Sidebar = styled.nav`
  background: ${theme.bgCard};
  border-right: 1px solid ${theme.border};
  padding: 18px 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
  overflow-y: auto;
`;

export const SidebarItem = styled.button`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 20px;
  border: none;
  border-left: 3px solid ${({ $active }) => $active ? theme.accent : 'transparent'};
  background: ${({ $active }) => $active ? theme.accentGlow : 'transparent'};
  color: ${({ $active }) => $active ? theme.accent : theme.text2};
  font-family: ${theme.fontBody};
  font-size: 13px;
  font-weight: ${({ $active }) => $active ? 600 : 400};
  cursor: pointer;
  width: 100%;
  text-align: left;
  transition: all 0.15s;

  &:hover {
    background: ${theme.accentGlow};
    color: ${theme.accent};
  }
`;

export const SidebarSection = styled.div`
  padding: 8px 20px 4px;
  font-size: 9px;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: ${theme.text3};
  font-family: ${theme.fontMono};
  margin-top: ${({ $mt }) => $mt || 0}px;
`;

export const SidebarInfo = styled.div`
  margin: 4px 16px;
  font-size: 10px;
  color: ${theme.text3};
  font-family: ${theme.fontMono};
  line-height: 1.8;
  background: ${theme.bgCardAlt};
  border: 1px solid ${theme.border};
  border-radius: 6px;
  padding: 8px 10px;
`;

export const MainArea = styled.main`
  overflow-y: auto;
  padding: 28px;
  background: ${theme.bg};
  animation: ${fadeUp} 0.25s ease;
`;

// ─────────────────────────────────────────────────────────────────────────────
// CARD
// ─────────────────────────────────────────────────────────────────────────────
export const Card = styled.div`
  background: ${theme.bgCard};
  border: 1px solid ${theme.border};
  border-radius: 12px;
  overflow: hidden;
  animation: ${fadeUp} 0.3s ease;
  margin-bottom: 16px;
`;

export const CardHeader = styled.div`
  padding: 15px 20px;
  border-bottom: 1px solid ${theme.border};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
`;

export const CardTitle = styled.h3`
  font-size: 15px;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const CardBody = styled.div`
  padding: 18px 20px;
`;

// ─────────────────────────────────────────────────────────────────────────────
// ATOMS
// ─────────────────────────────────────────────────────────────────────────────
export const Spinner = styled.span`
  display: inline-block;
  width: ${({ $size }) => $size || 16}px;
  height: ${({ $size }) => $size || 16}px;
  border: 2px solid ${theme.border};
  border-top-color: ${theme.accent};
  border-radius: 50%;
  animation: ${spin} 0.75s linear infinite;
  flex-shrink: 0;
`;

export const SkeletonRow = styled.div`
  height: 13px;
  border-radius: 4px;
  background: linear-gradient(
    90deg,
    ${theme.bgCard} 25%,
    ${theme.border} 50%,
    ${theme.bgCard} 75%
  );
  background-size: 200% 100%;
  animation: ${shimmer} 1.4s infinite;
  margin-bottom: 10px;
  width: ${({ $w }) => $w || '100%'};
`;

export const StatusDot = styled.span`
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${({ $color }) => $color || theme.accent};
  box-shadow: 0 0 6px ${({ $color }) => $color || theme.accent};
  flex-shrink: 0;
  ${({ $pulse }) => $pulse && css`animation: ${pulse} 2s infinite;`}
`;

export const NetworkBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-family: ${theme.fontMono};
  font-weight: 500;
  background: ${({ $online }) => $online ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)'};
  border: 1px solid ${({ $online }) => $online ? theme.green : theme.red};
  color: ${({ $online }) => $online ? theme.green : theme.red};
`;

export const AlertBox = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 10px 14px;
  border-radius: 8px;
  font-size: 12px;
  margin-bottom: 12px;
  animation: ${fadeUp} 0.2s ease;
  border: 1px solid ${({ $type }) =>
    $type === 'success' ? theme.green :
    $type === 'offline' ? theme.amber :
    $type === 'info'    ? theme.blue  : theme.red};
  background: ${({ $type }) =>
    $type === 'success' ? 'rgba(16,185,129,0.08)' :
    $type === 'offline' ? 'rgba(245,158,11,0.08)' :
    $type === 'info'    ? 'rgba(59,130,246,0.08)' : 'rgba(239,68,68,0.08)'};
  color: ${({ $type }) =>
    $type === 'success' ? theme.green :
    $type === 'offline' ? theme.amber :
    $type === 'info'    ? theme.blue  : theme.red};
`;

export const FeatureCallout = styled.div`
  padding: 10px 14px;
  background: rgba(0,201,167,0.05);
  border: 1px solid rgba(0,201,167,0.18);
  border-radius: 8px;
  margin-bottom: 14px;
  font-size: 11px;
  color: ${theme.text2};
  font-family: ${theme.fontMono};
  line-height: 1.75;
`;

export const Breadcrumb = styled.div`
  font-size: 11px;
  color: ${theme.text3};
  font-family: ${theme.fontMono};
  margin-bottom: 12px;

  span { color: ${theme.accent}; }
`;

export const GridMain = styled.div`
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: 18px;
  align-items: start;

  @media (max-width: 1100px) {
    grid-template-columns: 1fr;
  }
`;
