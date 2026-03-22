import { useState } from "react";
import { AppBar, Toolbar, IconButton, Typography, Box } from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";

/* ─── THEME ──────────────────────────────────────────── */
const theme = createTheme({
  palette: { mode: "light", primary: { main: "#0473EA" } },
  typography: { fontFamily: '"SC Prosper Sans","Helvetica Neue",Arial,sans-serif' },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: "#ffffff",
          color: "#333333",
          boxShadow: "none",
          borderBottom: "1px solid #CCCCCC",
        },
      },
    },
  },
});

const FONT = '"SC Prosper Sans","Helvetica Neue",Arial,sans-serif';
const BRAND = "#0473EA";

/* ─── SVGs ───────────────────────────────────────────── */
const LogoSVG = () => (
  <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
    <rect x="0.69" y="0" width="15.31" height="17.84" rx="1" fill="#0473EA" />
    <rect x="0.04" y="11.49" width="15.94" height="12.51" rx="1" fill="#38D200" />
    <rect x="0" y="19.70" width="6.46" height="4.29" rx="0.8" fill="#0473EA" />
    <rect x="9.13" y="4.87" width="6.41" height="4.29" rx="0.8" fill="#38D200" />
  </svg>
);

const MenuSVG = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <rect x="1" y="3"    width="14" height="1.5" rx="0.75" fill="#00172E" />
    <rect x="1" y="7.25" width="14" height="1.5" rx="0.75" fill="#00172E" />
    <rect x="1" y="11.5" width="14" height="1.5" rx="0.75" fill="#00172E" />
  </svg>
);

const ChevronRightSVG = () => (
  <svg width="6" height="10" viewBox="0 0 6 10" fill="none">
    <path d="M1 1l4 4-4 4" stroke="#4D4D4D" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SparkleSVG = ({ color = "#0250A3", size = 10 }) => (
  <svg width={size} height={size} viewBox="0 0 10 10" fill="none">
    <path d="M5 0.5l1.2 3.3H9.5L6.9 5.8l1 3.2L5 7.4 2.1 9l1-3.2L.5 3.8h3.3z" fill={color} />
  </svg>
);

const NotifSVG = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <rect x="2" y="7" width="18" height="13" rx="2" stroke="#333333" strokeWidth="1.5" />
    <path d="M7 7V5a4 4 0 018 0v2" stroke="#333333" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M8 12h6M11 10v4" stroke="#333333" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

const NewChatSVG = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <rect x="1" y="1" width="12" height="10" rx="2" stroke="white" strokeWidth="1.5" />
    <path d="M3 11l1.5 2.5 1.5-2.5" fill="white" />
    <line x1="4" y1="5"   x2="10" y2="5"   stroke="white" strokeWidth="1.1" strokeLinecap="round" />
    <line x1="4" y1="7.5" x2="8"  y2="7.5" stroke="white" strokeWidth="1.1" strokeLinecap="round" />
  </svg>
);

/**
 * SharedHeader
 *
 * Props:
 *   onMenuClick   — called when hamburger is clicked
 *   onNewChat     — called when New Chat is clicked
 *   notifCount    — red badge count (default 5, pass 0 to hide)
 *   breadcrumb    — optional: { label: string, badge?: string }
 *                   When provided renders: Client Adviser › <label> [badge pill]
 *                   When omitted renders the plain "Client Adviser" dashboard header
 */
export default function SharedHeader({
  onMenuClick = () => {},
  onNewChat   = () => {},
  notifCount  = 5,
  breadcrumb  = null,
}) {
  return (
    <ThemeProvider theme={theme}>
      <AppBar position="static" elevation={0}>
        <Toolbar sx={{ px: "21px", minHeight: "52px !important", gap: "16px" }}>

          {/* ── Hamburger ── */}
          <IconButton onClick={onMenuClick} edge="start" sx={{ p: 0, flexShrink: 0 }}>
            <MenuSVG />
          </IconButton>

          {/* ── Logo + brand + optional breadcrumb ── */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, flex: 1, minWidth: 0 }}>
            <LogoSVG />
            <Typography
              sx={{ fontFamily: FONT, fontWeight: 500, fontSize: 14, color: "#4D4D4D", lineHeight: "16px", whiteSpace: "nowrap" }}
            >
              Client Adviser
            </Typography>

            {breadcrumb && (
              <>
                {/* › separator — rotated chevron */}
                <Box sx={{ display: "flex", flexShrink: 0, transform: "rotate(-90deg)" }}>
                  <ChevronRightSVG />
                </Box>

                {/* Page label */}
                <Typography
                  sx={{ fontFamily: FONT, fontWeight: 500, fontSize: 14, color: "#262626", lineHeight: "16px", whiteSpace: "nowrap" }}
                >
                  {breadcrumb.label}
                </Typography>

                {/* Optional AI badge pill */}
                {breadcrumb.badge && (
                  <Box sx={{
                    display: "flex", alignItems: "center", gap: "4px",
                    px: "8px", py: "2px",
                    bgcolor: "#CCE3FA", border: "1px solid #68ABF2", borderRadius: "99px",
                    flexShrink: 0,
                  }}>
                    <SparkleSVG color="#0250A3" size={10} />
                    <Typography sx={{ fontFamily: FONT, fontSize: 12, color: "#0250A3", lineHeight: "16px" }}>
                      {breadcrumb.badge}
                    </Typography>
                  </Box>
                )}
              </>
            )}
          </Box>

          {/* ── Notification bell with badge ── */}
          {notifCount > 0 && (
            <Box sx={{
              position: "relative", width: 36, height: 36, flexShrink: 0,
              display: "flex", alignItems: "center", justifyContent: "center",
              borderRadius: "8px", cursor: "pointer",
              "&:hover": { bgcolor: "#f5f5f5" },
            }}>
              <NotifSVG />
              <Box sx={{
                position: "absolute", top: 0, right: 0,
                minWidth: 16, height: 16,
                bgcolor: "#E53935", borderRadius: "99px",
                display: "flex", alignItems: "center", justifyContent: "center",
                px: "3px", border: "1.5px solid #fff",
              }}>
                <Typography sx={{ fontFamily: FONT, fontSize: 9, fontWeight: 700, color: "#fff", lineHeight: 1 }}>
                  {notifCount}
                </Typography>
              </Box>
            </Box>
          )}

          {/* ── New Chat button ── */}
          <Box
            onClick={onNewChat}
            sx={{
              display: "flex", alignItems: "center", gap: "6px", flexShrink: 0,
              bgcolor: BRAND, borderRadius: "99px", px: "16px", py: "9px",
              cursor: "pointer", userSelect: "none",
              transition: "background 0.15s",
              "&:hover": { bgcolor: "#0360C7" },
            }}
          >
            <NewChatSVG />
            <Typography sx={{ fontFamily: FONT, fontWeight: 400, fontSize: 14, color: "#fff", lineHeight: "22px" }}>
              New Chat
            </Typography>
          </Box>

        </Toolbar>
      </AppBar>
    </ThemeProvider>
  );
}

/* ─── USAGE EXAMPLES (for reference) ─────────────────── */
//
// Dashboard (no breadcrumb):
//   <SharedHeader onMenuClick={openSidebar} onNewChat={startChat} notifCount={5} />
//
// REP page (with breadcrumb + AI badge):
//   <SharedHeader
//     onMenuClick={openSidebar}
//     onNewChat={startChat}
//     notifCount={5}
//     breadcrumb={{ label: "Prepare RFP", badge: "AI Generated Form" }}
//   />
//
// Any page without notifications:
//   <SharedHeader notifCount={0} breadcrumb={{ label: "Briefing Notes" }} />