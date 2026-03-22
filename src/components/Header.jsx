import React from "react";
import { AppBar, Toolbar, IconButton, Typography, Box } from "@mui/material";

/* ─── SVGs ───────────────────────────────────────────── */
const LogoSVG = ({ size = 24 }) => (
<svg xmlns="http://www.w3.org/2000/svg" width="16" height="24" viewBox="0 0 16 24" fill="none">
  <g clipPath="url(#clip0_1788_58634)">
    <path d="M12.4183 23.6477L1.76452 17.0959C1.76452 17.0959 0.428919 16.3694 0.121786 15.0202C-0.306507 13.1228 1.10799 11.4941 1.10799 11.4941L14.9374 19.9992C16.0053 20.6565 16.2955 22.0004 15.6108 23.0117C14.9064 24.0521 13.4581 24.2837 12.4183 23.6477Z" fill="#38D200"/>
    <path d="M2.32482 10.0888C2.32482 10.0888 0.693359 9.15735 0.693359 7.00445C0.693359 4.85954 2.32482 3.93878 2.32482 3.93878L8.15189 0.340885C9.22544 -0.305779 10.6512 -0.00506696 11.3331 1.0115C12.0037 2.0121 11.7079 3.33469 10.6653 3.992L5.75399 7.00977L14.1198 12.1538C14.1198 12.1538 15.6245 12.9681 15.9232 14.344C16.3374 16.2626 14.9398 17.8434 14.9398 17.8434L2.32482 10.0888Z" fill="#0473EA"/>
    <path d="M2.29659 23.9931C2.84323 23.9931 3.23207 23.8307 3.61246 23.5966L6.45837 21.8482L3.61529 20.0998C3.23207 19.8656 2.82914 19.7033 2.29941 19.7033C1.0427 19.69 0.0142349 20.64 0.000146201 21.8243C-0.0139424 23.0084 0.991987 23.9798 2.24587 23.9931C2.26278 23.9931 2.27969 23.9931 2.29659 23.9931Z" fill="#0473EA"/>
    <path d="M13.2916 4.86523C12.745 4.86523 12.3562 5.02756 11.9758 5.26174L9.12988 7.01014L11.9758 8.76115C12.3589 8.99538 12.7619 9.15768 13.2916 9.15768C14.5456 9.1444 15.5515 8.17308 15.5374 6.98884C15.5233 5.82059 14.5258 4.87854 13.2916 4.86523Z" fill="#38D200"/>
  </g>
  <defs>
    <clipPath id="clip0_1788_58634">
      <rect width="16" height="24" fill="white"/>
    </clipPath>
  </defs>
</svg>
);

const MenuSVG = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <rect x="1" y="3" width="14" height="1.5" rx="0.75" fill="#00172E" />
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
    <rect x="2" y="7" width="18" height="13" rx="2" stroke="#333" strokeWidth="1.5" />
    <path d="M7 7V5a4 4 0 018 0v2" stroke="#333" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M8 12h6M11 10v4" stroke="#333" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

const FONT = '"SC Prosper Sans", "Helvetica Neue", Arial, sans-serif';
const BRAND = "#0473EA";

/* ─── HEADER COMPONENT ───────────────────────────────── */
function Header({ onMenuClick, showBreadcrumb = false, showNewChat = false }) {
  return (
    <AppBar position="static" elevation={0} sx={{ background: "#ffffff", color: "#333333", borderBottom: "1px solid #CCCCCC" }}>
      <Toolbar sx={{ px: "21px", minHeight: "52px !important", gap: "20px" }}>
        <IconButton onClick={onMenuClick} edge="start" sx={{ p: 0, mr: 0 }}>
          <MenuSVG />
        </IconButton>
        
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, flex: 1 }}>
          <LogoSVG size={24} />
          <Typography sx={{ fontFamily: FONT, fontWeight: 500, fontSize: 14, color: "#4D4D4D", lineHeight: "16px" }}>
            Client Adviser
          </Typography>

          {showBreadcrumb && (
            <>
              <Box sx={{ transform: "rotate(-90deg)", display: "flex", ml: 1 }}><ChevronRightSVG /></Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: "6px", ml: 1 }}>
                <Typography sx={{ fontFamily: FONT, fontWeight: 500, fontSize: 14, color: "#262626" }}>Prepare RFP</Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: "4px", px: 1, py: "2px", bgcolor: "#CCE3FA", border: "1px solid #68ABF2", borderRadius: "99px" }}>
                  <SparkleSVG color="#0250A3" size={10} />
                  <Typography sx={{ fontFamily: FONT, fontSize: 12, color: "#0250A3", lineHeight: "16px" }}>AI Generated Form</Typography>
                </Box>
              </Box>
            </>
          )}
        </Box>

        {/* Notification icon with badge */}
        <Box sx={{ position: "relative", cursor: "pointer", width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "8px", "&:hover": { bgcolor: "#f5f5f5" } }}>
          <NotifSVG />
          <Box sx={{ position: "absolute", top: 0, right: 0, minWidth: 16, height: 16, bgcolor: "#E53935", borderRadius: "99px", display: "flex", alignItems: "center", justifyContent: "center", px: "3px", border: "1.5px solid #fff" }}>
            <Typography sx={{ fontFamily: FONT, fontSize: 9, fontWeight: 700, color: "#fff", lineHeight: 1 }}>5</Typography>
          </Box>
        </Box>

        {showNewChat && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, bgcolor: BRAND, color: "#fff", borderRadius: "99px", px: 2, py: "9px", cursor: "pointer", "&:hover": { bgcolor: "#0360C7" }, userSelect: "none" }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <rect x="1" y="1" width="12" height="10" rx="2" stroke="white" strokeWidth="1.5" />
              <path d="M3 11l1.5 2.5 1.5-2.5" fill="white" />
            </svg>
            <Typography sx={{ fontFamily: FONT, fontWeight: 400, fontSize: 14, color: "#fff", lineHeight: "22px" }}>New Chat</Typography>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
}

export default Header;
