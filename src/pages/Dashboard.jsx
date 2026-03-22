import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Toolbar, IconButton, Typography, Box, Card, CardContent,
  TextField, InputAdornment, Chip, Divider, Drawer, Avatar,
} from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import Header from "../components/Header";

/* ─── THEME ─────────────────────────────────────────── */
const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#0473EA" },
    background: { default: "#F0F7FC", paper: "#ffffff" },
  },
  typography: { fontFamily: '"SC Prosper Sans", "Helvetica Neue", Arial, sans-serif' },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          border: "1px solid #CCCCCC",
          boxShadow: "none",
          transition: "box-shadow 0.2s",
          "&:hover": { boxShadow: "0 2px 12px rgba(0,0,0,0.08)", cursor: "pointer" },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: { root: { background: "#ffffff", color: "#333333", boxShadow: "none", borderBottom: "1px solid #CCCCCC" } },
    },
  },
});

/* ─── SVG ASSETS ─────────────────────────────────────── */
// Globe logo (used in hero & header small)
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

import '../assets/fonts/fonts.css';
import heroLogo from '../assets/images/AI_CTA_70.svg';

const HeroGlobeSVG = () => (
  <img src={heroLogo} alt="Hero Globe" />
);

// Action card icons
const NotesSVG = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
    <rect x="6" y="4" width="20" height="26" rx="3" fill="#0473EA" />
    <rect x="9" y="9" width="14" height="2" rx="1" fill="white" />
    <rect x="9" y="13" width="14" height="2" rx="1" fill="white" />
    <rect x="9" y="17" width="10" height="2" rx="1" fill="white" />
    <rect x="20" y="22" width="10" height="10" rx="2" fill="#38D200" />
    <path d="M23 27l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const MeetingSVG = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
    <rect x="4" y="8" width="28" height="22" rx="3" fill="#0473EA" />
    <rect x="4" y="8" width="28" height="7" rx="3" fill="#0250A3" />
    <rect x="11" y="4" width="3" height="7" rx="1.5" fill="#38D200" />
    <rect x="22" y="4" width="3" height="7" rx="1.5" fill="#38D200" />
    <rect x="8" y="19" width="5" height="5" rx="1" fill="white" />
    <rect x="15" y="19" width="5" height="5" rx="1" fill="white" />
    <rect x="22" y="19" width="5" height="5" rx="1" fill="#CCE3FA" />
  </svg>
);

const RFPSVG = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
    <path d="M4 8l14-5 14 5v14c0 6-14 12-14 12S4 28 4 22V8z" fill="#0473EA" />
    <rect x="13" y="13" width="10" height="2" rx="1" fill="white" />
    <rect x="13" y="17" width="7" height="2" rx="1" fill="white" />
    <circle cx="26" cy="26" r="6" fill="#38D200" />
    <path d="M23 26l2 2 4-3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Mic SVG
const MicSVG = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <rect x="5.5" y="1" width="5" height="8" rx="2.5" stroke="#00172E" strokeWidth="1.5" />
    <path d="M2.5 8a5.5 5.5 0 0010 0" stroke="#00172E" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="8" y1="13.5" x2="8" y2="15.5" stroke="#00172E" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="5" y1="15.5" x2="11" y2="15.5" stroke="#00172E" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

// Send SVG
const SendSVG = ({ color = "white" }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M14 2L2 7l5 1.5M14 2L9.5 14 8.5 8.5M14 2L8.5 8.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Menu SVG
const MenuSVG = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <rect x="1" y="3" width="14" height="1.5" rx="0.75" fill="#00172E" />
    <rect x="1" y="7.25" width="14" height="1.5" rx="0.75" fill="#00172E" />
    <rect x="1" y="11.5" width="14" height="1.5" rx="0.75" fill="#00172E" />
  </svg>
);

// Chat / New Chat SVG
const NewChatSVG = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <rect x="1" y="1" width="12" height="10" rx="2" stroke="white" strokeWidth="1.5" />
    <path d="M3 11l1.5 2.5 1.5-2.5" fill="white" />
    <line x1="4" y1="5" x2="10" y2="5" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
    <line x1="4" y1="7.5" x2="8" y2="7.5" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

// Lightbulb SVG
const LightbulbSVG = () => (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
    <path d="M7.5 1a4.5 4.5 0 00-2 8.5V11h4V9.5A4.5 4.5 0 007.5 1z" stroke="#0473EA" strokeWidth="1.25" fill="none" />
    <rect x="5.5" y="11" width="4" height="1.5" rx="0.75" fill="#0473EA" />
    <rect x="6" y="12.5" width="3" height="1" rx="0.5" fill="#0473EA" />
  </svg>
);

// Sparkle SVG
const SparkleSVG = ({ color }) => (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
    <path d="M5 0l1 4h4l-3 2 1 4-3-2-3 2 1-4L0 4h4z" fill={color} />
  </svg>
);

// Arrow right SVG
const ArrowRightSVG = ({ color = "#0473EA" }) => (
  <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
    <path d="M2 5.5h7M6 2.5l3 3-3 3" stroke={color} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Prompt library icon
const PromptSVG = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <circle cx="7" cy="7" r="5.5" stroke="#0473EA" strokeWidth="1.25" />
    <path d="M5 5.5c0-1.1.9-2 2-2s2 .9 2 2c0 .8-.5 1.5-1.2 1.8L7 8v1" stroke="#0473EA" strokeWidth="1.2" strokeLinecap="round" />
    <circle cx="7" cy="10.5" r="0.6" fill="#0473EA" />
  </svg>
);

// People SVG
const PeopleSVG = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="6" cy="5" r="2.5" stroke="#0473EA" strokeWidth="1.2" />
    <path d="M1 14c0-2.8 2.2-5 5-5s5 2.2 5 5" stroke="#0473EA" strokeWidth="1.2" strokeLinecap="round" />
    <circle cx="12" cy="5" r="2" stroke="#0473EA" strokeWidth="1.2" />
    <path d="M14 14c0-2-1.3-3.7-3-4.4" stroke="#0473EA" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

/* ─── DATA ───────────────────────────────────────────── */
const actionCards = [
  { Icon: NotesSVG, title: "Prepare briefing notes", desc: "Get simple explanations for complex market instruments." },
  { Icon: MeetingSVG, title: "Prepare meeting", desc: "Get simple explanations for complex market instruments." },
  { Icon: RFPSVG, title: "Prepare RFP", desc: "Get simple explanations for complex market instruments.", path: "/reppage" },
];

const contextChips = [
  { label: "Apex", bg: "#CCE3FA", border: "#68ABF2", color: "#0250A3" },
  { label: "Apex", bg: "#CCE3FA", border: "#68ABF2", color: "#0250A3" },
  { label: "Apex", bg: "#CCE3FA", border: "#68ABF2", color: "#0250A3" },
  { label: "GreenEnergy", bg: "#D7F7CD", border: "#87E769", color: "#269300" },
];

const insightCards = [
  {
    title: "Emerging Liquidity Pressure",
    meta: "Apex Holdings · Call Report · Transaction Banking · SG",
    badge: "Medium 74%",
    badgeBg: "#FEEFD0", badgeBorder: "#FCCE72", badgeColor: "#AF790E",
    desc: "Recent RM calls flag elongating receivables and repeated OD usage, with the CFO seeking better daily cash visibility. Indicates near-term working capital stress and a timely opportunity to position Cash Management and Trade Finance solutions.",
    tags: ["Cash Management", "Trade Finance"],
    potential: "$150k",
    type: "Cross-sell",
    note: "Schedule a CFO call to demo real-time cash visibility and propose a Cash Management pilot before the next OD renewal.",
    updated: "Updated today",
  },
  {
    title: "High FX Conversion on SG–IN Corridor",
    meta: "TechFlow Logistics · SWIFT Data · FX & Payments",
    badge: "High 90%",
    badgeBg: "#D7F7CD", badgeBorder: "#87E769", badgeColor: "#269300",
    desc: "Majority of outbound payments on this corridor involve on-the-fly FX conversion, indicating price sensitivity and an opportunity to proactively offer FX pricing, hedging, or corridor-specific solutions. No standing FX arrangement is in place, leaving margin on the table and exposing the client",
    tags: ["Cash Management", "Trade Finance"],
    potential: "$150k",
    type: "Cross-sell",
    note: "Schedule a CFO call to demo real-time cash visibility and propose a Cash Management pilot before the next OD renewal.",
    updated: "Updated today",
  },
];

/* ─── SIDEBAR DATA ───────────────────────────────────── */
const aiMenuItems = [
  { Icon: NotesSVG, label: "Prepare briefing notes", starred: true, active: true },
  { Icon: MeetingSVG, label: "Prepare meeting", starred: true },
  { Icon: RFPSVG, label: "Research", starred: false },
  { Icon: RFPSVG, label: "Prepare RFP", starred: true },
  { Icon: NotesSVG, label: "Climate risk assessment", starred: true },
  { Icon: MeetingSVG, label: "CESGRA assessment", starred: true },
];

const chatHistory = [
  { text: "Analyzed risk exposure across 12 clients", time: "Today, 10:42 AM" },
  { text: "Developed a comprehensive strategy for client engagement...", time: "Today, 10:42 AM", active: true },
  { text: "Launched a new marketing campaign that increased brand visibility...", time: "Today, 10:42 AM" },
  { text: "Conducted a workshop on effective communication techniques...", time: "Today, 10:42 AM" },
  { text: "Implemented a feedback system to enhance customer satisfaction...", time: "Today, 10:42 AM" },
  { text: "Analyzed market trends to identify growth opportunities...", time: "Today, 10:42 AM" },
  { text: "Collaborated with cross-functional teams to streamline processes...", time: "Today, 10:42 AM" },
  { text: "Developed training materials for new software...", time: "Today, 10:42 AM" },
];

const FONT = '"SC Prosper Sans", "Helvetica Neue", Arial, sans-serif';
const BRAND = "#0473EA";

/* ─── SIDEBAR SVGs ───────────────────────────────────── */
const SearchSVG = () => (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
    <circle cx="6.88" cy="6.88" r="5" stroke="#808080" strokeWidth="1.25" />
    <path d="M10.44 10.44L13.5 13.5" stroke="#808080" strokeWidth="1.25" strokeLinecap="round" />
  </svg>
);

const FilterSVG = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <rect x="0" y="1" width="14" height="1.5" rx="0.75" fill="#00172E" />
    <rect x="2" y="5" width="10" height="1.5" rx="0.75" fill="#00172E" />
    <rect x="4" y="9" width="6" height="1.5" rx="0.75" fill="#00172E" />
  </svg>
);

const StarFilledSVG = () => (
  <svg width="12" height="11" viewBox="0 0 12 11" fill="none">
    <path d="M6 0.5l1.4 3.9H11L8.1 6.6l1 3.9L6 8.2 2.9 10.5l1-3.9L1 4.4h3.6z" fill="#FDC700" stroke="#FDC700" strokeWidth="0.5" />
  </svg>
);

const NotifSVG = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <rect x="2" y="1.33" width="12" height="10" rx="1.33" stroke="#666666" strokeWidth="1.33" />
    <path d="M6.85 14h2.3" stroke="#666666" strokeWidth="1.33" strokeLinecap="round" />
  </svg>
);

const SettingsSVG = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <rect x="1.99" y="1.33" width="12.02" height="13.33" rx="1.33" stroke="#666666" strokeWidth="1.33" />
    <circle cx="8" cy="8" r="2" stroke="#666666" strokeWidth="1.33" />
  </svg>
);

const LogoutSVG = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <rect x="2" y="2" width="4" height="12" rx="0.67" stroke="#666666" strokeWidth="1.33" />
    <path d="M8 8H14M14 8l-2.5-2.5M14 8l-2.5 2.5" stroke="#666666" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ─── AI MENU ITEM ICONS (small 16px SVGs) ───────────── */
const NoteIconSm = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <rect x="2" y="1" width="10" height="13" rx="1.5" fill="#0473EA" />
    <rect x="4" y="4" width="6" height="1.2" rx="0.6" fill="white" />
    <rect x="4" y="6.5" width="6" height="1.2" rx="0.6" fill="white" />
    <rect x="4" y="9" width="4" height="1.2" rx="0.6" fill="white" />
    <rect x="9" y="10" width="5" height="5" rx="1" fill="#38D200" />
  </svg>
);

const MeetingIconSm = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <rect x="1" y="4" width="14" height="11" rx="1.5" fill="#0473EA" />
    <rect x="1" y="4" width="14" height="4" rx="1.5" fill="#0250A3" />
    <rect x="4.5" y="1" width="2" height="4" rx="1" fill="#38D200" />
    <rect x="9.5" y="1" width="2" height="4" rx="1" fill="#38D200" />
    <rect x="3" y="10" width="3" height="3" rx="0.5" fill="white" />
    <rect x="7" y="10" width="3" height="3" rx="0.5" fill="white" />
  </svg>
);

const ResearchIconSm = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="7" cy="7" r="5" stroke="#0473EA" strokeWidth="1.5" />
    <path d="M11 11L14.5 14.5" stroke="#0473EA" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M5 7h4M7 5v4" stroke="#0473EA" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

const RFPIconSm = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M2 4l6-2.5L14 4v7c0 3-6 5.5-6 5.5S2 14 2 11V4z" fill="#0473EA" />
    <rect x="5.5" y="6.5" width="5" height="1.2" rx="0.6" fill="white" />
    <rect x="5.5" y="8.8" width="3.5" height="1.2" rx="0.6" fill="white" />
  </svg>
);

const ClimateIconSm = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="6" stroke="#0473EA" strokeWidth="1.5" />
    <path d="M8 2v2M8 12v2M2 8h2M12 8h2" stroke="#38D200" strokeWidth="1.2" strokeLinecap="round" />
    <circle cx="8" cy="8" r="2" fill="#38D200" />
  </svg>
);

const CESGRAIconSm = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <rect x="1" y="2" width="14" height="12" rx="1.5" fill="#0473EA" />
    <rect x="3" y="5" width="4" height="1.2" rx="0.6" fill="white" />
    <rect x="3" y="7.5" width="6" height="1.2" rx="0.6" fill="white" />
    <rect x="3" y="10" width="5" height="1.2" rx="0.6" fill="white" />
    <circle cx="12" cy="5" r="2" fill="#38D200" />
  </svg>
);

const sidebarMenuItems = [
  { Icon: NoteIconSm,    label: "Prepare briefing notes",  starred: true,  active: true  },
  { Icon: MeetingIconSm, label: "Prepare meeting",         starred: true,  active: false },
  { Icon: ResearchIconSm,label: "Research",                starred: false, active: false },
  { Icon: RFPIconSm,     label: "Prepare RFP",             starred: true,  active: false },
  { Icon: ClimateIconSm, label: "Climate risk assessment", starred: true,  active: false },
  { Icon: CESGRAIconSm,  label: "CESGRA assessment",       starred: true,  active: false },
];

const sidebarChatHistory = [
  { text: "Analyzed risk exposure across 12 clients",                            time: "Today, 10:42 AM", active: false, tag: "RFP",            tagBg: "#CCE3FA", tagColor: "#0250A3" },
  { text: "Developed a comprehensive strategy for client engagement...",         time: "Today, 10:42 AM", active: false, tag: "Client meeting",  tagBg: "#D7F7CD", tagColor: "#269300" },
  { text: "Launched a new marketing campaign that increased brand visibility...", time: "Today, 10:42 AM", active: false, tag: "Briefing note",  tagBg: "#FEEFD0", tagColor: "#AF790E" },
  { text: "Conducted a workshop on effective communication techniques...",        time: "Today, 10:42 AM", active: true,  tag: "General",         tagBg: "#E5E5E5", tagColor: "#5C6B7D" },
  { text: "Implemented a feedback system to enhance customer satisfaction...",   time: "Today, 10:42 AM", active: false, tag: null },
  { text: "Analyzed market trends to identify growth opportunities...",           time: "Today, 10:42 AM", active: false, tag: null },
  { text: "Collaborated with cross-functional teams to streamline processes...", time: "Today, 10:42 AM", active: false, tag: null },
  { text: "Developed training materials for new software rollout...",             time: "Today, 10:42 AM", active: false, tag: null },
  { text: "Reviewed quarterly performance metrics for strategic adjustments...", time: "Today, 10:42 AM", active: false, tag: null },
];

/* ─── SIDEBAR ────────────────────────────────────────── */
function Sidebar({ open, onClose }) {
  const [search, setSearch] = useState("");

  return (
    <Drawer
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: 353,
          bgcolor: "#ffffff",
          boxShadow: "0px 25px 50px -12px rgba(0,0,0,0.25)",
          borderRight: "1px solid #CCCCCC",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        },
      }}
    >
      {/* ── Header ── */}
      <Box sx={{ px: 2, py: "10px", borderBottom: "1px solid #CCCCCC", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: "5px" }}>
          <LogoSVG size={16} />
          <Typography sx={{ fontFamily: FONT, fontWeight: 500, fontSize: 14, color: "#333333", lineHeight: "16px" }}>
            Client Adviser
          </Typography>
        </Box>
        {/* Close icon — X using two overlapping outlines from HTML */}
        <Box
          onClick={onClose}
          sx={{ width: 36, height: 36, borderRadius: "99px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", "&:hover": { bgcolor: "#f5f5f5" } }}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M4 4l12 12M16 4L4 16" stroke="#666666" strokeWidth="1.67" strokeLinecap="round" />
          </svg>
        </Box>
      </Box>

      {/* ── Search row ── */}
      <Box sx={{ px: "12px", py: "10px", display: "flex", alignItems: "center", gap: "10px", flexShrink: 0 }}>
        {/* Search field */}
        <Box sx={{ flex: 1, display: "flex", alignItems: "center", gap: 1, bgcolor: "#FBFBFB", borderRadius: "12px", border: "1px solid rgba(204,204,204,0.5)", px: "12px", py: "8px" }}>
          <SearchSVG />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            style={{ border: "none", background: "transparent", outline: "none", flex: 1, fontFamily: FONT, fontSize: 14, fontWeight: 400, color: "#808080", lineHeight: "22px" }}
          />
        </Box>
        {/* Filter button */}
        <Box sx={{ minWidth: 32, minHeight: 32, width: 32, height: 32, p: "12px", bgcolor: "#ffffff", borderRadius: "48px", border: "1px solid #CCCCCC", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", boxSizing: "content-box", "&:hover": { bgcolor: "#f5f5f5" } }}>
          <FilterSVG />
        </Box>
      </Box>

      {/* ── Scrollable middle ── */}
      <Box sx={{ flex: 1, overflowY: "auto", minHeight: 0, px: 2, pb: 2 }}>

        {/* AI Assistant section label */}
        <Box sx={{ py: "10px", display: "flex", alignItems: "center" }}>
          <Typography sx={{ fontFamily: FONT, fontWeight: 400, fontSize: 14, color: "#333333", lineHeight: "22px" }}>
            AI Assistant
          </Typography>
        </Box>

        {/* AI Menu Items */}
        <Box sx={{ display: "flex", flexDirection: "column" }}>
          {sidebarMenuItems.map((item, idx) => (
            <Box
              key={idx}
              sx={{
                px: "10px", py: "12px",
                bgcolor: item.active ? "#F0F7FC" : "transparent",
                borderRadius: "8px",
                borderLeft: item.active ? `3px solid ${BRAND}` : "3px solid transparent",
                display: "flex", alignItems: "center", justifyContent: "space-between",
                cursor: "pointer",
                transition: "background 0.15s, border-color 0.15s",
                "&:hover": {
                  bgcolor: "#E5F1FC",
                  borderLeft: `3px solid ${BRAND}`,
                  "& .menu-label": { color: BRAND },
                },
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <Box sx={{ width: 20, height: 20, p: "2px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <item.Icon />
                </Box>
                <Typography className="menu-label" sx={{ fontFamily: FONT, fontWeight: 500, fontSize: 14, color: item.active ? BRAND : "#0D0D0D", lineHeight: "20px", transition: "color 0.15s" }}>
                  {item.label}
                </Typography>
              </Box>
              {item.starred && (
                <Box sx={{ width: 26, height: 26, pt: "6px", pl: "6px", pr: "6px", borderRadius: "6px", display: "flex", alignItems: "flex-start", justifyContent: "flex-start", flexShrink: 0 }}>
                  <StarFilledSVG />
                </Box>
              )}
            </Box>
          ))}
        </Box>

        {/* Chat History label */}
        <Box sx={{ py: "10px", display: "flex", alignItems: "center", gap: "10px", mt: "8px" }}>
          <Typography sx={{ fontFamily: FONT, fontWeight: 400, fontSize: 14, color: "#333333", lineHeight: "22px" }}>
            Chat History
          </Typography>
          {/* count pill */}
          <Box sx={{ px: 1, py: "2px", bgcolor: "#ffffff", border: `1px solid ${BRAND}`, borderRadius: "99px", display: "flex", alignItems: "center" }}>
            <Typography sx={{ fontFamily: FONT, fontSize: 12, color: BRAND, lineHeight: "16px" }}>7</Typography>
          </Box>
        </Box>

        {/* Filter chips row */}
        <Box sx={{ display: "flex", gap: "6px", mb: "10px", flexWrap: "wrap" }}>
          {[
            { label: "All",            bg: BRAND,     color: "#fff",    border: BRAND },
            { label: "RFP",            bg: "#fff",    color: "#0D0D0D", border: "#CCCCCC" },
            { label: "Client meeting", bg: "#fff",    color: "#0D0D0D", border: "#CCCCCC" },
            { label: "Briefing note",  bg: "#fff",    color: "#0D0D0D", border: "#CCCCCC" },
            { label: "General",        bg: "#fff",    color: "#0D0D0D", border: "#CCCCCC" },
          ].map((chip) => (
            <Box
              key={chip.label}
              sx={{
                px: "10px", py: "4px",
                bgcolor: chip.bg,
                color: chip.color,
                border: `1px solid ${chip.border}`,
                borderRadius: "99px",
                cursor: "pointer",
                transition: "background 0.15s",
                "&:hover": { bgcolor: chip.bg === "#fff" ? "#F0F7FC" : "#0360C7" },
              }}
            >
              <Typography sx={{ fontFamily: FONT, fontSize: 12, fontWeight: chip.bg === BRAND ? 500 : 400, color: chip.color, lineHeight: "18px" }}>
                {chip.label}
              </Typography>
            </Box>
          ))}
        </Box>

        {/* Chat History Items */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: "2px" }}>
          {sidebarChatHistory.map((chat, idx) => (
            <Box
              key={idx}
              sx={{
                pl: "8px", pr: "10px", py: "10px",
                bgcolor: chat.active ? "#F0F7FC" : "#ffffff",
                borderRadius: "12px",
                borderLeft: chat.active ? `3px solid ${BRAND}` : "3px solid transparent",
                display: "flex", alignItems: "center", gap: "10px",
                cursor: "pointer",
                transition: "background 0.15s, border-color 0.15s",
                "&:hover": { bgcolor: "#F0F7FC", borderLeft: `3px solid ${BRAND}` },
              }}
            >
              <Box sx={{ flex: 1, display: "flex", alignItems: "center", gap: "10px" }}>
                <Box sx={{ flex: 1 }}>
                  <Typography sx={{ fontFamily: FONT, fontSize: 12, fontWeight: chat.active ? 500 : 400, color: "#262626", lineHeight: "14px", mb: "6px" }}>
                    {chat.text}
                  </Typography>
                  <Box sx={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
                    <Typography sx={{ fontFamily: FONT, fontSize: 12, fontWeight: 400, color: "#A6A6A6", lineHeight: "14px" }}>
                      {chat.time}
                    </Typography>
                    {chat.tag && (
                      <Box sx={{ display: "flex", alignItems: "center", gap: "4px" }}>
                        <Box sx={{ width: 5, height: 5, borderRadius: "50%", bgcolor: chat.tagColor, flexShrink: 0 }} />
                        <Box sx={{ px: "6px", py: "1px", bgcolor: chat.tagBg, borderRadius: "99px" }}>
                          <Typography sx={{ fontFamily: FONT, fontSize: 11, color: chat.tagColor, lineHeight: "16px", fontWeight: 400 }}>
                            {chat.tag}
                          </Typography>
                        </Box>
                      </Box>
                    )}
                  </Box>
                </Box>
                {/* Blue dot */}
                <Box sx={{ width: 5, height: 5, borderRadius: "50%", bgcolor: BRAND, flexShrink: 0 }} />
              </Box>
            </Box>
          ))}
        </Box>

      </Box>

      {/* ── Fixed bottom ── */}
      <Box sx={{ borderTop: "1px solid #CCCCCC", bgcolor: "#ffffff", flexShrink: 0 }}>

        {/* Notifications */}
        <Box sx={{ px: "24px", py: 0, height: 36, mt: "17px", display: "flex", alignItems: "center", gap: "12px", cursor: "pointer", borderRadius: "8px", mx: "16px", "&:hover": { bgcolor: "#f9fafb" } }}>
          <NotifSVG />
          <Typography sx={{ fontFamily: FONT, fontWeight: 500, fontSize: 14, color: "#0D0D0D", lineHeight: "20px" }}>
            Notifications
          </Typography>
        </Box>

        {/* Settings */}
        <Box sx={{ px: "24px", py: 0, height: 36, mt: "4px", display: "flex", alignItems: "center", gap: "12px", cursor: "pointer", borderRadius: "8px", mx: "16px", "&:hover": { bgcolor: "#f9fafb" } }}>
          <SettingsSVG />
          <Typography sx={{ fontFamily: FONT, fontWeight: 500, fontSize: 14, color: "#0D0D0D", lineHeight: "20px" }}>
            Settings
          </Typography>
        </Box>

        {/* Divider */}
        <Divider sx={{ mt: "13px", mx: "16px", borderColor: "rgba(204,204,204,0.5)" }} />

        {/* User profile row */}
        <Box sx={{ px: "24px", py: 0, height: 36, mt: "13px", mb: "17px", display: "flex", alignItems: "center", gap: "12px", mx: "16px" }}>
          <Avatar sx={{ width: 32, height: 32, bgcolor: "#38D200", fontSize: 12, fontWeight: 500, fontFamily: FONT, flexShrink: 0 }}>SC</Avatar>
          <Box sx={{ flex: 1, overflow: "hidden" }}>
            <Typography sx={{ fontFamily: FONT, fontWeight: 500, fontSize: 14, color: "#0D0D0D", lineHeight: "20px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              Sarah Chen
            </Typography>
            <Typography sx={{ fontFamily: FONT, fontWeight: 400, fontSize: 12, color: "#666666", lineHeight: "16px" }}>
              Relationship Manager
            </Typography>
          </Box>
          <Box sx={{ cursor: "pointer", flexShrink: 0 }}>
            <LogoutSVG />
          </Box>
        </Box>

      </Box>
    </Drawer>
  );
}

/* ─── INSIGHT CARD ───────────────────────────────────── */
function InsightCard({ card }) {
  return (
    <Card sx={{ flex: 1, p: 0 }}>
      <CardContent sx={{ p: "16px", "&:last-child": { pb: "16px" }, display: "flex", flexDirection: "column", gap: "16px" }}>

        {/* Title + badge */}
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 1 }}>
          <Box>
            <Typography sx={{ fontFamily: FONT, fontWeight: 700, fontSize: 14, color: "#0D0D0D", lineHeight: "22px" }}>{card.title}</Typography>
            <Typography sx={{ fontFamily: FONT, fontWeight: 400, fontSize: 12, color: "#666666", lineHeight: "16px" }}>{card.meta}</Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, bgcolor: card.badgeBg, borderRadius: "99px", px: 1, py: "2px", border: `1px solid ${card.badgeBorder}`, flexShrink: 0 }}>
            <SparkleSVG color={card.badgeColor} />
            <Typography sx={{ fontFamily: FONT, fontSize: 12, color: card.badgeColor, lineHeight: "16px" }}>{card.badge}</Typography>
          </Box>
        </Box>

        {/* Description + tags */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
          <Typography sx={{ fontFamily: FONT, fontSize: 12, color: "#344358", lineHeight: "16px" }}>{card.desc}</Typography>
          <Box sx={{ display: "flex", gap: 0.5, flexWrap: "wrap" }}>
            {card.tags.map((t) => (
              <Box key={t} sx={{ px: 1, py: "2px", bgcolor: "#E5E5E5", border: "1px solid #B2B2B2", borderRadius: "99px" }}>
                <Typography sx={{ fontFamily: FONT, fontSize: 12, color: "#5C6B7D", lineHeight: "16px" }}>{t}</Typography>
              </Box>
            ))}
          </Box>
        </Box>

        {/* Potential row */}
        <Box sx={{ borderTop: "1px solid #CCCCCC", pt: 1, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Box>
            <Typography sx={{ fontFamily: FONT, fontSize: 10, color: "#666666", textTransform: "uppercase", letterSpacing: 0.5, lineHeight: "18px" }}>Potential</Typography>
            <Typography sx={{ fontFamily: FONT, fontSize: 18, fontWeight: 700, color: BRAND, lineHeight: "26px" }}>{card.potential}</Typography>
          </Box>
          <Box sx={{ px: 1, py: "2px", bgcolor: "#fff", border: `1px solid ${BRAND}`, borderRadius: "99px" }}>
            <Typography sx={{ fontFamily: FONT, fontSize: 12, color: BRAND, lineHeight: "16px" }}>{card.type}</Typography>
          </Box>
        </Box>

        {/* Note */}
        <Typography sx={{ fontFamily: FONT, fontSize: 12, color: "#344358", lineHeight: "16px" }}>{card.note}</Typography>

        {/* Footer */}
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Typography sx={{ fontFamily: FONT, fontSize: 10.5, color: "#5C6B7D", lineHeight: "15.75px" }}>{card.updated}</Typography>
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, cursor: "pointer" }}>
            <Typography sx={{ fontFamily: FONT, fontSize: 10.5, color: BRAND, lineHeight: "15.75px" }}>Deep dive</Typography>
            <ArrowRightSVG />
          </Box>
        </Box>

      </CardContent>
    </Card>
  );
}

/* ─── MAIN COMPONENT ─────────────────────────────────── */
export default function Dashboard() {
  const [inputValue, setInputValue] = useState("");
  const [chips, setChips] = useState(contextChips);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const removeChip = (idx) => setChips(chips.filter((_, i) => i !== idx));

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ minHeight: "100vh", bgcolor: "#ffffff", fontFamily: FONT }}>
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <Header onMenuClick={() => setSidebarOpen(true)} />

        {/* Page bg */}
        <Box sx={{ bgcolor: "#F0F7FC", minHeight: "calc(100vh - 52px)" }}>
          <Box sx={{ maxWidth: 1440, mx: "auto", px: "20px", py: "20px" }}>

            {/* White center card */}
            <Box sx={{ bgcolor: "#ffffff", borderRadius: "12px", boxShadow: "0px 1px 4px rgba(0,0,0,0.15)", px: "220px", py: "40px", display: "flex", flexDirection: "column", alignItems: "center", gap: "20px" }}>

              {/* Hero globe + heading */}
              <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "20px" }}>
               <HeroGlobeSVG />
                <Typography sx={{ fontFamily: FONT, fontWeight: 500, fontSize: 28, color: "#0D0D0D", lineHeight: "44px", letterSpacing: "0.16px", textAlign: "center" }}>
                  Hello! What Can I Help You Today?
                </Typography>
              </Box>

              {/* Action cards */}
              <Box sx={{ width: 940, display: "flex", gap: "16px" }}>
                {actionCards.map(({ Icon, title, desc, path }, idx) => (
                  <Box key={idx} 
                       onClick={() => path && navigate(path)}
                       sx={{ flex: 1, p: "12px", bgcolor: "#E5F1FC", borderRadius: "8px", border: "1px solid #CCE3FA", display: "flex", flexDirection: "column", gap: "10px", cursor: "pointer", "&:hover": { bgcolor: "#d9eafa" } }}>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <Box sx={{ width: 40, height: 40, p: "2px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Icon />
                      </Box>
                      <Box sx={{ flex: 1 }} />
                    </Box>
                    <Box>
                      <Typography sx={{ fontFamily: FONT, fontWeight: 700, fontSize: 14, color: "#262626", lineHeight: "22px" }}>{title}</Typography>
                      <Typography sx={{ fontFamily: FONT, fontWeight: 400, fontSize: 12, color: "#262626", lineHeight: "20px" }}>{desc}</Typography>
                    </Box>
                  </Box>
                ))}
              </Box>

              {/* OR divider */}
              <Box sx={{ width: 955, display: "flex", alignItems: "center", gap: "12px" }}>
                <Box sx={{ flex: 1, height: 1, bgcolor: "#E2E8F0" }} />
                <Typography sx={{ fontFamily: FONT, fontSize: 10.5, color: "#5C6B7D", letterSpacing: "0.21px", textAlign: "center", lineHeight: "15.75px", whiteSpace: "nowrap" }}>
                  OR{"\n"}ASK OUR AI ASSISTANT
                </Typography>
                <Box sx={{ flex: 1, height: 1, bgcolor: "#E2E8F0" }} />
              </Box>

              {/* Chat input */}
              <Box sx={{ width: 940, bgcolor: "#FBFBFB", border: "1px solid #CCCCCC", borderRadius: "12px", overflow: "hidden" }}>
                {/* Context row */}
                <Box sx={{ px: 2, py: 1, display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap", borderBottom: "1px solid #EEEEEE" }}>
                  <PeopleSVG />
                  <Typography sx={{ fontFamily: FONT, fontSize: 12, color: "#5C6B7D", letterSpacing: "0.21px" }}>Context:</Typography>
                  {chips.map((c, idx) => (
                    <Box key={idx} sx={{ display: "flex", alignItems: "center", gap: 0.5, px: 1, py: "2px", bgcolor: c.bg, border: `1px solid ${c.border}`, borderRadius: "99px", cursor: "pointer" }}
                      onClick={() => removeChip(idx)}>
                      <Typography sx={{ fontFamily: FONT, fontSize: 12, color: c.color, lineHeight: "16px" }}>{c.label}</Typography>
                      <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                        <path d="M1.5 1.5l5 5M6.5 1.5l-5 5" stroke={c.color} strokeWidth="1.2" strokeLinecap="round" />
                      </svg>
                    </Box>
                  ))}
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, px: 1, py: "2px", bgcolor: "#fff", border: `1px solid ${BRAND}`, borderRadius: "99px", cursor: "pointer" }}>
                    <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                      <path d="M4 1.5v5M1.5 4h5" stroke={BRAND} strokeWidth="1.2" strokeLinecap="round" />
                    </svg>
                    <Typography sx={{ fontFamily: FONT, fontSize: 12, color: BRAND, lineHeight: "16px" }}>Add</Typography>
                  </Box>
                </Box>

                {/* Input row */}
                <Box sx={{ px: 2, py: 1, display: "flex", alignItems: "center", gap: 2 }}>
                  {/* More action icon */}
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <rect x="1" y="7" width="14" height="1.5" rx="0.75" fill="#00172E" />
                    <rect x="1" y="3.5" width="14" height="1.5" rx="0.75" fill="#00172E" />
                    <rect x="1" y="10.5" width="14" height="1.5" rx="0.75" fill="#00172E" />
                  </svg>
                  {/* Prompt icon */}
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <circle cx="8" cy="8" r="6.5" stroke="#00172E" strokeWidth="1.2" />
                    <path d="M6 6.5c0-1.1.9-2 2-2s2 .9 2 2c0 .8-.5 1.5-1.2 1.8L8 9v1" stroke="#00172E" strokeWidth="1.1" strokeLinecap="round" />
                    <circle cx="8" cy="11.5" r="0.6" fill="#00172E" />
                  </svg>

                  <Typography sx={{ flex: 1, fontFamily: FONT, fontSize: 14, color: "#999999", lineHeight: "22px" }}>
                    {inputValue || "Ask anything..."}
                  </Typography>
                  <input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    style={{ position: "absolute", opacity: 0, width: 0, height: 0 }}
                  />

                  <Box sx={{ cursor: "pointer" }} onClick={() => {}}>
                    <MicSVG />
                  </Box>
                  <Box sx={{ width: 32, height: 32, borderRadius: "48px", bgcolor: "#68ABF2", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", "&:hover": { bgcolor: BRAND } }}>
                    <SendSVG />
                  </Box>
                </Box>
              </Box>

              {/* Prompt Library button */}
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, px: 2, py: "9px", bgcolor: "#fff", border: `1px solid ${BRAND}`, borderRadius: "32px", cursor: "pointer", "&:hover": { bgcolor: "#f0f7ff" } }}>
                <PromptSVG />
                <Typography sx={{ fontFamily: FONT, fontSize: 14, color: BRAND, lineHeight: "22px" }}>Prompt Library</Typography>
              </Box>

              {/* Top AI Insights header */}
              <Box sx={{ width: 940, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <LightbulbSVG />
                  <Typography sx={{ fontFamily: FONT, fontWeight: 700, fontSize: 14, color: "#0F172A", lineHeight: "21px" }}>Top AI Insights</Typography>
                  <Typography sx={{ fontFamily: FONT, fontSize: 12.25, color: "#5C6B7D", lineHeight: "18.38px" }}>2 of 5 opportunities flagged</Typography>
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, cursor: "pointer" }}>
                  <Typography sx={{ fontFamily: FONT, fontSize: 12.25, color: BRAND, lineHeight: "18.38px" }}>View all</Typography>
                  <ArrowRightSVG />
                </Box>
              </Box>

              {/* Insight Cards */}
              <Box sx={{ width: 940, display: "flex", gap: "16px", alignItems: "stretch" }}>
                {insightCards.map((card, idx) => <InsightCard key={idx} card={card} />)}
              </Box>

            </Box>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
