import { useState, useRef } from "react";
import {
  AppBar, Toolbar, IconButton, Typography, Box,
  TextField, Select, MenuItem, FormControl,
  Radio, RadioGroup, FormControlLabel, Snackbar, Alert,
  Autocomplete, Chip, Drawer, LinearProgress,
} from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";

/* ─── THEME ─────────────────────────────────────────── */
const theme = createTheme({
  palette: { mode: "light", primary: { main: "#0473EA" }, background: { default: "#F0F7FC", paper: "#fff" } },
  typography: { fontFamily: '"SC Prosper Sans","Helvetica Neue",Arial,sans-serif' },
  components: {
    MuiAppBar: { styleOverrides: { root: { background: "#fff", color: "#333", boxShadow: "none", borderBottom: "1px solid #CCCCCC" } } },
    MuiOutlinedInput: {
      styleOverrides: {
        root: { borderRadius: 6, fontSize: 14, backgroundColor: "#FBFBFB" },
        notchedOutline: { borderColor: "#CCCCCC" },
      },
    },
    MuiSelect: { styleOverrides: { select: { paddingTop: 9, paddingBottom: 9 } } },
    MuiMenuItem: { styleOverrides: { root: { fontFamily: '"SC Prosper Sans","Helvetica Neue",Arial,sans-serif', fontSize: 14 } } },
  },
});

const FONT = '"SC Prosper Sans","Helvetica Neue",Arial,sans-serif';
const BRAND = "#0473EA";

/* ─── DUMMY DATA ─────────────────────────────────────── */
const CLIENTS = [
  { id: "CLI-4201", name: "Apex Holdings",         type: "G" },
  { id: "CLI-4202", name: "TechFlow Logistics",    type: "C" },
  { id: "CLI-4203", name: "GreenEnergy Corp",      type: "G" },
  { id: "CLI-4204", name: "Meridian Capital",      type: "C" },
  { id: "CLI-4205", name: "Pacific Rim Partners",  type: "C" },
  { id: "GRP-0012", name: "SC Banking Group",      type: "G" },
  { id: "GRP-0013", name: "Asia Pacific Cluster",  type: "G" },
];

const REGIONS = ["Asia Pacific", "Europe", "North America", "Middle East & Africa", "Latin America", "Greater China"];

const COUNTRIES_BY_REGION = {
  "Asia Pacific":          ["Singapore", "Hong Kong", "Australia", "Japan", "India", "South Korea", "Malaysia", "Indonesia"],
  "Europe":                ["United Kingdom", "Germany", "France", "Netherlands", "Switzerland", "Sweden", "Italy", "Spain"],
  "North America":         ["United States", "Canada", "Mexico"],
  "Middle East & Africa":  ["UAE", "Saudi Arabia", "Qatar", "South Africa", "Kenya", "Nigeria"],
  "Latin America":         ["Brazil", "Colombia", "Chile", "Argentina", "Peru"],
  "Greater China":         ["China", "Taiwan", "Macau"],
};

const CLIENT_TYPES = ["Corporate", "Financial Institution", "Government", "Non-Profit", "SME", "Multinational", "Sovereign"];
const PRODUCT_TYPES = ["Cash Management", "Trade Finance", "FX & Payments", "Lending", "Investment Banking", "Securities Services", "Transaction Banking"];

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

const SearchSVG = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="7" cy="7" r="5" stroke="#A6A6A6" strokeWidth="1.3" />
    <path d="M11 11L14 14" stroke="#A6A6A6" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

const DownloadSVG = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M1.75 12.25h10.5M7 1.75v8M7 9.75L4.08 6.83M7 9.75l2.92-2.92" stroke="#344358" strokeWidth="1.17" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const DocSVG = () => (
  <svg width="22" height="27" viewBox="0 0 22 27" fill="none">
    <rect x="1" y="1" width="16" height="21" rx="2" fill="#00172E" />
    <rect x="16" y="1" width="5" height="5" rx="1" fill="#38D200" />
    <circle cx="18" cy="20" r="4" fill="white" />
    <circle cx="18" cy="20" r="3" fill="#38D200" />
    <path d="M16.5 20l1 1.2 2-2" stroke="white" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ChevronDownSVG = () => (
  <svg width="11" height="6" viewBox="0 0 11 6" fill="none">
    <path d="M1 1l4.5 4L10 1" stroke={BRAND} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const AskAISVG = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
    <circle cx="6" cy="6" r="5" stroke={BRAND} strokeWidth="1.2" />
    <path d="M4.5 5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5c0 .6-.37 1.12-.9 1.35L6 7v.5" stroke={BRAND} strokeWidth="1" strokeLinecap="round" />
    <circle cx="6" cy="9" r="0.5" fill={BRAND} />
  </svg>
);

const GlobeSVG = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
    <circle cx="20" cy="20" r="19" fill="url(#globeGrad)" stroke="rgba(4,115,234,0.21)" strokeWidth="1" />
    <defs>
      <radialGradient id="globeGrad" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="white" />
        <stop offset="100%" stopColor="rgba(229,241,252,0.8)" />
      </radialGradient>
    </defs>
    <rect x="7.8" y="3.51" width="24.65" height="28.84" rx="3" fill="#0473EA" />
    <rect x="5.55" y="22.38" width="17.88" height="14.61" rx="2" fill="#38D200" />
    <rect x="22.22" y="10.95" width="10.23" height="6.98" rx="1.5" fill="#38D200" />
  </svg>
);

const NotifSVG = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <rect x="2" y="7" width="18" height="13" rx="2" stroke="#333" strokeWidth="1.5" />
    <path d="M7 7V5a4 4 0 018 0v2" stroke="#333" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M8 12h6M11 10v4" stroke="#333" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

const TrashSVG = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M2 3.5h10M5 3.5V2.5a.5.5 0 01.5-.5h3a.5.5 0 01.5.5v1M5.5 6v4M8.5 6v4M3 3.5l.7 8a.5.5 0 00.5.5h5.6a.5.5 0 00.5-.5l.7-8" stroke="#E00A15" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ─── REUSABLE COMPONENTS ────────────────────────────── */
const SectionCard = ({ title, required = true, children }) => (
  <Box sx={{ width: "100%", border: "1px solid #E2E8F0", borderRadius: "11px", overflow: "hidden", bgcolor: "#fff" }}>
    <Box sx={{ px: 2, height: 46, bgcolor: "#F5F5F5", borderBottom: "1px solid #E2E8F0", display: "flex", alignItems: "center" }}>
      <Typography sx={{ fontFamily: FONT, fontWeight: 700, fontSize: 12.25, color: "#344358", textTransform: "uppercase", letterSpacing: 0.49 }}>
        {title}{required && <span style={{ color: "#E00A15" }}> *</span>}
      </Typography>
    </Box>
    <Box sx={{ p: 2 }}>{children}</Box>
  </Box>
);

const FieldLabel = ({ children, required }) => (
  <Typography sx={{ fontFamily: FONT, fontSize: 12, fontWeight: 500, color: "#4D4D4D", mb: 0.75, display: "flex", alignItems: "center", gap: 0.5 }}>
    {children}{required && <span style={{ color: "#CA0913" }}>*</span>}
  </Typography>
);

const StyledSelect = ({ value, onChange, options, placeholder }) => (
  <FormControl fullWidth size="small">
    <Select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      displayEmpty
      IconComponent={ChevronDownSVG}
      sx={{ borderRadius: "6px", fontSize: 14, fontFamily: FONT, bgcolor: "#fff", height: 40, "& .MuiOutlinedInput-notchedOutline": { borderColor: "#CCCCCC" } }}
    >
      <MenuItem value="" disabled>
        <Typography sx={{ fontFamily: FONT, fontSize: 14, color: "#999" }}>{placeholder}</Typography>
      </MenuItem>
      {options.map((opt) => (
        <MenuItem key={opt} value={opt}>
          <Typography sx={{ fontFamily: FONT, fontSize: 14, color: "#262626" }}>{opt}</Typography>
        </MenuItem>
      ))}
    </Select>
  </FormControl>
);

const FieldToolbar = ({ value, onChange, onAskAI }) => {
  const [history, setHistory] = useState([""]);
  const [historyIdx, setHistoryIdx] = useState(0);

  const handleAskAI = () => {
    const aiText = "Our comprehensive solution leverages cutting-edge technology and deep industry expertise to address the client's specific needs, delivering measurable outcomes and long-term value.";
    const newHistory = [...history.slice(0, historyIdx + 1), aiText];
    setHistory(newHistory);
    setHistoryIdx(newHistory.length - 1);
    onChange(aiText);
    if (onAskAI) onAskAI();
  };

  const handleUndo = () => {
    if (historyIdx > 0) { setHistoryIdx(historyIdx - 1); onChange(history[historyIdx - 1]); }
  };
  const handleRedo = () => {
    if (historyIdx < history.length - 1) { setHistoryIdx(historyIdx + 1); onChange(history[historyIdx + 1]); }
  };

  const canUndo = historyIdx > 0;
  const canRedo = historyIdx < history.length - 1;

  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
      <Box onClick={handleAskAI} sx={{ display: "flex", alignItems: "center", gap: 0.75, px: 1, py: "4px", border: `1px solid ${BRAND}`, borderRadius: "99px", cursor: "pointer", "&:hover": { bgcolor: "#f0f7ff" } }}>
        <AskAISVG />
        <Typography sx={{ fontFamily: FONT, fontSize: 12, color: BRAND, lineHeight: "16px" }}>Ask AI</Typography>
      </Box>
      <Box sx={{ width: 32, height: 32, border: "1px solid #CCCCCC", borderRadius: "99px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", "&:hover": { bgcolor: "#f5f5f5" } }}>
        <SparkleSVG color={BRAND} size={14} />
      </Box>
      <Box sx={{ width: 1, height: 24, bgcolor: "#CCCCCC", mx: 0.5 }} />
      <Box onClick={handleUndo} sx={{ px: 1, py: "4px", bgcolor: canUndo ? "#fff" : "#E5E5E5", border: "1px solid #CCCCCC", borderRadius: "99px", display: "flex", alignItems: "center", justifyContent: "center", cursor: canUndo ? "pointer" : "default", opacity: canUndo ? 1 : 0.5 }}>
        <Typography sx={{ fontFamily: FONT, fontSize: 12, color: canUndo ? "#344358" : "#A6A6A6" }}>↺</Typography>
      </Box>
      <Box onClick={handleRedo} sx={{ px: 1, py: "4px", bgcolor: canRedo ? "#fff" : "#E5E5E5", border: "1px solid #CCCCCC", borderRadius: "99px", display: "flex", alignItems: "center", justifyContent: "center", cursor: canRedo ? "pointer" : "default", opacity: canRedo ? 1 : 0.5 }}>
        <Typography sx={{ fontFamily: FONT, fontSize: 12, color: canRedo ? "#344358" : "#A6A6A6" }}>↻</Typography>
      </Box>
    </Box>
  );
};

const StepBadge = ({ n }) => (
  <Box sx={{ width: 22, height: 22, bgcolor: "#E5F1FC", border: "1px solid #81B9F4", borderRadius: "11px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, mt: "1px" }}>
    <Typography sx={{ fontFamily: FONT, fontSize: 10, fontWeight: 700, color: "#034EA6" }}>{n}</Typography>
  </Box>
);

/* ─── TASKS DRAWER DATA ──────────────────────────────── */
const TASKS = [
  {
    id: 1, type: "Review RFP", priority: "High", priorityColor: "#E00A15", priorityBg: "#FFF0F0",
    title: "Review RFP response",
    company: "TechCorp Industries",
    rfp: "Corporate Banking Services RFP 2026",
    assignee: "James Wilson", assigneeInitials: "JW", assigneeBg: "#CCE3FA", assigneeColor: "#0250A3",
    daysAgo: "5 days ago",
    due: "Overdue by 4 days", dueColor: "#E00A15", dueIcon: true,
    progress: null,
  },
  {
    id: 2, type: "Review RFP", priority: "Medium", priorityColor: "#AF790E", priorityBg: "#FEEFD0",
    title: "Review RFP response",
    company: "Asia Pacific Holdings",
    rfp: "Treasury Management & Cash Solutions RFP",
    assignee: "Sarah Chen", assigneeInitials: "SC", assigneeBg: "#D7F7CD", assigneeColor: "#269300",
    daysAgo: "5 days ago",
    due: "Overdue by 2 days", dueColor: "#E00A15", dueIcon: true,
    progress: { value: 23, total: 100 },
  },
  {
    id: 3, type: "Review RFP", priority: "Low", priorityColor: "#5C6B7D", priorityBg: "#F0F0F0",
    title: "Review RFP response",
    company: "Meridian Bank plc",
    rfp: "Trade Finance & SCF RFP 2026",
    assignee: "Alex Martinez", assigneeInitials: "AM", assigneeBg: "#E5E5E5", assigneeColor: "#444",
    daysAgo: "15 Mar",
    due: "Due in 3 days", dueColor: "#5C6B7D", dueIcon: false,
    progress: null,
  },
  {
    id: 4, type: "Review briefing", priority: "Medium", priorityColor: "#AF790E", priorityBg: "#FEEFD0",
    title: "Review briefing note",
    company: "GreenEnergy Corp",
    rfp: "Sustainable Finance Briefing 2026",
    assignee: "Sarah Chen", assigneeInitials: "SC", assigneeBg: "#D7F7CD", assigneeColor: "#269300",
    daysAgo: "2 days ago",
    due: "Due in 5 days", dueColor: "#5C6B7D", dueIcon: false,
    progress: null,
  },
  {
    id: 5, type: "Approve RFP", priority: "High", priorityColor: "#E00A15", priorityBg: "#FFF0F0",
    title: "Approve final RFP submission",
    company: "Apex Holdings",
    rfp: "Cash Management RFP 2026",
    assignee: "James Wilson", assigneeInitials: "JW", assigneeBg: "#CCE3FA", assigneeColor: "#0250A3",
    daysAgo: "1 day ago",
    due: "Overdue by 1 day", dueColor: "#E00A15", dueIcon: true,
    progress: { value: 78, total: 100 },
  },
];

const TASK_TABS = ["All (5)", "Pending (4)", "In progress (1)", "Done"];

/* ─── MY TASKS DRAWER ────────────────────────────────── */
function MyTasksDrawer({ open, onClose }) {
  const [activeTab, setActiveTab] = useState(0);

  const filtered = TASKS.filter((t) => {
    if (activeTab === 1) return !t.progress;
    if (activeTab === 2) return !!t.progress;
    if (activeTab === 3) return false;
    return true;
  });

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: 420,
          boxShadow: "0px 25px 50px -12px rgba(0,0,0,0.25)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        },
      }}
    >
      {/* ── Header ── */}
      <Box sx={{ px: 3, pt: 2.5, pb: 1.5, borderBottom: "1px solid #F0F0F0" }}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: "4px" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            {/* Task list icon */}
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <rect x="2" y="2" width="16" height="16" rx="3" stroke={BRAND} strokeWidth="1.5" />
              <path d="M6 7h8M6 10h5M6 13h7" stroke={BRAND} strokeWidth="1.3" strokeLinecap="round" />
            </svg>
            <Typography sx={{ fontFamily: FONT, fontWeight: 700, fontSize: 18, color: "#0D0D0D" }}>My tasks</Typography>
            {/* Count badge */}
            <Box sx={{ width: 24, height: 24, borderRadius: "50%", bgcolor: BRAND, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Typography sx={{ fontFamily: FONT, fontSize: 12, fontWeight: 700, color: "#fff" }}>5</Typography>
            </Box>
          </Box>
          <Box onClick={onClose} sx={{ cursor: "pointer", p: "4px", borderRadius: "6px", "&:hover": { bgcolor: "#f5f5f5" } }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 3l10 10M13 3L3 13" stroke="#666" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </Box>
        </Box>
        <Typography sx={{ fontFamily: FONT, fontSize: 13, color: "#5C6B7D" }}>4 tasks awaiting your action</Typography>
      </Box>

      {/* ── Filter tabs ── */}
      <Box sx={{ px: 3, py: 1.5, display: "flex", gap: 1, borderBottom: "1px solid #F0F0F0", flexWrap: "wrap" }}>
        {TASK_TABS.map((tab, idx) => (
          <Box
            key={tab}
            onClick={() => setActiveTab(idx)}
            sx={{
              px: "12px", py: "5px", borderRadius: "99px", cursor: "pointer",
              bgcolor: activeTab === idx ? BRAND : "#fff",
              border: `1px solid ${activeTab === idx ? BRAND : "#CCCCCC"}`,
              transition: "all 0.15s",
              "&:hover": { bgcolor: activeTab === idx ? "#0360C7" : "#f0f7ff", borderColor: BRAND },
            }}
          >
            <Typography sx={{ fontFamily: FONT, fontSize: 13, fontWeight: activeTab === idx ? 600 : 400, color: activeTab === idx ? "#fff" : "#344358" }}>
              {tab}
            </Typography>
          </Box>
        ))}
      </Box>

      {/* ── Task list ── */}
      <Box sx={{ flex: 1, overflowY: "auto" }}>
        {filtered.map((task, idx) => (
          <Box
            key={task.id}
            sx={{
              px: 3, py: 2,
              borderBottom: "1px solid #F0F0F0",
              cursor: "pointer",
              "&:hover": { bgcolor: "#FAFBFC" },
              transition: "background 0.12s",
            }}
          >
            {/* Row 1: type label + priority + chevron */}
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: "8px" }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                {/* Checkbox circle */}
                <Box sx={{ width: 16, height: 16, borderRadius: "50%", border: task.progress ? `2px solid ${BRAND}` : "1.5px solid #CCCCCC", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  {task.progress && (
                    <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                      <circle cx="4" cy="4" r="3" fill={BRAND} />
                    </svg>
                  )}
                </Box>
                <Typography sx={{ fontFamily: FONT, fontSize: 12, fontWeight: 500, color: BRAND, lineHeight: "16px" }}>
                  {task.type}
                </Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: "5px", px: "8px", py: "2px", bgcolor: task.priorityBg, borderRadius: "99px" }}>
                  <Box sx={{ width: 7, height: 7, borderRadius: "50%", bgcolor: task.priorityColor }} />
                  <Typography sx={{ fontFamily: FONT, fontSize: 11, fontWeight: 500, color: task.priorityColor }}>{task.priority}</Typography>
                </Box>
                <svg width="6" height="10" viewBox="0 0 6 10" fill="none">
                  <path d="M1 1l4 4-4 4" stroke="#CCCCCC" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Box>
            </Box>

            {/* Title */}
            <Typography sx={{ fontFamily: FONT, fontSize: 15, fontWeight: 700, color: "#0D0D0D", mb: "2px", lineHeight: "22px" }}>
              {task.title}
            </Typography>
            {/* Company */}
            <Typography sx={{ fontFamily: FONT, fontSize: 13, color: "#344358", mb: "2px", lineHeight: "18px" }}>
              {task.company}
            </Typography>
            {/* RFP name */}
            <Typography sx={{ fontFamily: FONT, fontSize: 12, color: "#5C6B7D", mb: "10px", lineHeight: "16px" }}>
              {task.rfp}
            </Typography>

            {/* Progress bar (if present) */}
            {task.progress && (
              <Box sx={{ mb: "10px" }}>
                <LinearProgress
                  variant="determinate"
                  value={(task.progress.value / task.progress.total) * 100}
                  sx={{
                    height: 6, borderRadius: 3, bgcolor: "#E5F1FC",
                    "& .MuiLinearProgress-bar": { bgcolor: BRAND, borderRadius: 3 },
                    mb: "4px",
                  }}
                />
                <Typography sx={{ fontFamily: FONT, fontSize: 11, color: "#5C6B7D", textAlign: "right" }}>
                  {task.progress.value}/{task.progress.total} reviewed
                </Typography>
              </Box>
            )}

            {/* Assignee row + due */}
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Box sx={{ width: 22, height: 22, borderRadius: "50%", bgcolor: task.assigneeBg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Typography sx={{ fontFamily: FONT, fontSize: 9, fontWeight: 700, color: task.assigneeColor }}>{task.assigneeInitials}</Typography>
                </Box>
                <Typography sx={{ fontFamily: FONT, fontSize: 12, color: "#5C6B7D" }}>
                  Assigned by <span style={{ color: "#0D0D0D", fontWeight: 500 }}>{task.assignee}</span> · {task.daysAgo}
                </Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: "4px" }}>
                {task.dueIcon && (
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <circle cx="7" cy="7" r="5.5" stroke={task.dueColor} strokeWidth="1.2" />
                    <path d="M7 4.5V7l1.5 1.5" stroke={task.dueColor} strokeWidth="1.1" strokeLinecap="round" />
                  </svg>
                )}
                <Typography sx={{ fontFamily: FONT, fontSize: 11, fontWeight: 500, color: task.dueColor, whiteSpace: "nowrap" }}>
                  {task.due}
                </Typography>
              </Box>
            </Box>
          </Box>
        ))}

        {/* Footer */}
        <Box sx={{ px: 3, py: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <circle cx="7" cy="7" r="5.5" stroke="#5C6B7D" strokeWidth="1.2" />
              <path d="M5 7l1.5 1.5 3-3" stroke="#5C6B7D" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <Typography sx={{ fontFamily: FONT, fontSize: 12, color: "#5C6B7D" }}>
              Tasks assigned to <span style={{ color: "#0D0D0D", fontWeight: 500 }}>You (Master Editor)</span>
            </Typography>
          </Box>
        </Box>
      </Box>
    </Drawer>
  );
}

/* ─── SHARED HEADER COMPONENT ────────────────────────── */
function SharedHeader({ onMenuClick = () => {}, onTasksClick = () => {}, onPrepareRFP = () => {}, notifCount = 5, breadcrumb = null, tasksCount = 3 }) {
  return (
    <AppBar position="static" elevation={0}>
      <Toolbar sx={{ px: "21px", minHeight: "52px !important", gap: "12px" }}>

        {/* ── Hamburger ── */}
        <IconButton onClick={onMenuClick} edge="start" sx={{ p: 0, mr: "4px", flexShrink: 0 }}>
          <MenuSVG />
        </IconButton>

        {/* ── Logo + breadcrumb ── */}
        <Box sx={{ display: "flex", alignItems: "center", gap: "8px", flex: 1, minWidth: 0 }}>
          <LogoSVG />
          <Typography sx={{ fontFamily: FONT, fontWeight: 500, fontSize: 14, color: "#4D4D4D", lineHeight: "16px", whiteSpace: "nowrap" }}>
            Client Adviser
          </Typography>
          {breadcrumb && (
            <>
              {/* › arrow separator */}
              <Typography sx={{ fontFamily: FONT, fontSize: 14, color: "#9CA3AF", mx: "2px" }}>›</Typography>
              <Typography sx={{ fontFamily: FONT, fontWeight: 700, fontSize: 14, color: "#0D0D0D", lineHeight: "16px", whiteSpace: "nowrap" }}>
                {breadcrumb.label}
              </Typography>
            </>
          )}
        </Box>

        {/* ── Right side actions ── */}
        <Box sx={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>

          {/* Notification bell icon with red badge */}
          {notifCount > 0 && (
            <Box sx={{ position: "relative", width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "8px", cursor: "pointer", "&:hover": { bgcolor: "#f5f5f5" } }}>
              {/* Document/clipboard icon matching screenshot */}
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <rect x="3" y="2" width="13" height="17" rx="2" stroke="#333333" strokeWidth="1.5" />
                <path d="M7 2.5V1.5a1 1 0 012 0v1" stroke="#333333" strokeWidth="1.2" strokeLinecap="round" />
                <path d="M6 8h8M6 11h5M6 14h7" stroke="#333333" strokeWidth="1.2" strokeLinecap="round" />
                <circle cx="17" cy="17" r="4" fill="#E53935" />
                <Typography component="text" x="17" y="20.5" textAnchor="middle" style={{ fontSize: 7, fontWeight: 700, fill: "#fff", fontFamily: FONT }}>
                  {notifCount}
                </Typography>
              </svg>
              {/* Red badge overlay */}
              <Box sx={{ position: "absolute", top: 1, right: 1, minWidth: 15, height: 15, bgcolor: "#E53935", borderRadius: "99px", display: "flex", alignItems: "center", justifyContent: "center", px: "3px", border: "1.5px solid #fff" }}>
                <Typography sx={{ fontFamily: FONT, fontSize: 8, fontWeight: 700, color: "#fff", lineHeight: 1 }}>{notifCount}</Typography>
              </Box>
            </Box>
          )}

          {/* Prepare RFP text button */}
          <Box
            onClick={onPrepareRFP}
            sx={{
              px: "14px", py: "7px",
              border: "1px solid #E2E8F0",
              borderRadius: "99px",
              cursor: "pointer",
              bgcolor: "#fff",
              "&:hover": { bgcolor: "#F0F7FC", borderColor: BRAND },
              transition: "all 0.15s",
            }}
          >
            <Typography sx={{ fontFamily: FONT, fontSize: 14, fontWeight: 500, color: "#0D0D0D", lineHeight: "18px", whiteSpace: "nowrap" }}>
              Prepare RFP
            </Typography>
          </Box>

          {/* My tasks pill button */}
          <Box
            onClick={onTasksClick}
            sx={{
              display: "flex", alignItems: "center", gap: "6px",
              px: "14px", py: "7px",
              border: "1px solid #E2E8F0",
              borderRadius: "99px",
              cursor: "pointer",
              bgcolor: "#fff",
              "&:hover": { bgcolor: "#F0F7FC", borderColor: BRAND },
              transition: "all 0.15s",
            }}
          >
            <Typography sx={{ fontFamily: FONT, fontSize: 14, fontWeight: 500, color: "#0D0D0D", lineHeight: "18px", whiteSpace: "nowrap" }}>
              My tasks
            </Typography>
            {/* Count badge */}
            <Box sx={{ minWidth: 18, height: 18, bgcolor: BRAND, borderRadius: "99px", display: "flex", alignItems: "center", justifyContent: "center", px: "4px" }}>
              <Typography sx={{ fontFamily: FONT, fontSize: 10, fontWeight: 700, color: "#fff", lineHeight: 1 }}>{tasksCount}</Typography>
            </Box>
          </Box>

        </Box>
      </Toolbar>
    </AppBar>
  );
}

/* ─── HEADER ─────────────────────────────────────────── */
function Header({ onMenuClick, onTasksClick }) {
  return (
    <SharedHeader
      onMenuClick={onMenuClick}
      onTasksClick={onTasksClick}
      notifCount={5}
      tasksCount={3}
      breadcrumb={{ label: "RFP Response" }}
    />
  );
}

/* ─── SUBHEADER ──────────────────────────────────────── */
function SubHeader({ tab, setTab }) {
  return (
    <Box sx={{ px: "20px", pt: "12px", display: "flex", alignItems: "center", gap: 1 }}>
      <Box sx={{ flex: 1 }} />
      <Box sx={{ p: "5px", bgcolor: "#fff", borderRadius: "48px", border: "1px solid #D9D9D9", display: "flex" }}>
        {[
          { key: "new",  label: "New RFP" },
          { key: "prev", label: "Previous", count: 3 },
        ].map(({ key, label, count }) => (
          <Box key={key} onClick={() => setTab(key)} sx={{ px: 1, py: "4px", borderRadius: "48px", cursor: "pointer", bgcolor: tab === key ? "#E5F1FC" : "transparent", border: tab === key ? "1px solid #81B9F4" : "1px solid transparent", display: "flex", alignItems: "center", gap: 0.75, transition: "background 0.15s" }}>
            <Typography sx={{ fontFamily: FONT, fontWeight: 500, fontSize: 14, color: tab === key ? "#0367D2" : "#00172E", lineHeight: "22px" }}>{label}</Typography>
            {count && (
              <Box sx={{ px: 1, py: "2px", bgcolor: "#fff", border: `1px solid ${BRAND}`, borderRadius: "99px" }}>
                <Typography sx={{ fontFamily: FONT, fontSize: 12, color: BRAND, lineHeight: "16px" }}>{count}</Typography>
              </Box>
            )}
          </Box>
        ))}
      </Box>
      <Box sx={{ flex: 1 }} />
      <GlobeSVG />
    </Box>
  );
}

/* ─── PREVIOUS RFPs (dummy table) ────────────────────── */
const PREV_RFPS = [
  { id: "RFP-001", client: "Apex Holdings",      title: "Cash Management Solution",      date: "12 Apr 2025", status: "Completed" },
  { id: "RFP-002", client: "TechFlow Logistics",  title: "FX & Trade Finance Package",    date: "05 Mar 2025", status: "In Review" },
  { id: "RFP-003", client: "GreenEnergy Corp",    title: "Sustainable Finance RFP",       date: "18 Feb 2025", status: "Draft"     },
];

function PreviousTab() {
  return (
    <Box sx={{ width: 640, display: "flex", flexDirection: "column", gap: "10px" }}>
      {PREV_RFPS.map((rfp) => (
        <Box key={rfp.id} sx={{ p: 2, bgcolor: "#fff", border: "1px solid #E2E8F0", borderRadius: "11px", display: "flex", justifyContent: "space-between", alignItems: "center", "&:hover": { boxShadow: "0 2px 8px rgba(0,0,0,0.07)", cursor: "pointer" } }}>
          <Box>
            <Typography sx={{ fontFamily: FONT, fontWeight: 700, fontSize: 14, color: "#0D0D0D", mb: "2px" }}>{rfp.title}</Typography>
            <Typography sx={{ fontFamily: FONT, fontSize: 12, color: "#5C6B7D" }}>{rfp.client} · {rfp.date}</Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Box sx={{ px: 1.5, py: "3px", borderRadius: "99px", bgcolor: rfp.status === "Completed" ? "#D7F7CD" : rfp.status === "In Review" ? "#CCE3FA" : "#E5E5E5", border: `1px solid ${rfp.status === "Completed" ? "#87E769" : rfp.status === "In Review" ? "#68ABF2" : "#CCCCCC"}` }}>
              <Typography sx={{ fontFamily: FONT, fontSize: 11, fontWeight: 500, color: rfp.status === "Completed" ? "#269300" : rfp.status === "In Review" ? "#0250A3" : "#666" }}>{rfp.status}</Typography>
            </Box>
            <Typography sx={{ fontFamily: FONT, fontSize: 12, color: BRAND, cursor: "pointer", "&:hover": { textDecoration: "underline" } }}>View →</Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );
}

/* ─── MAIN PAGE ──────────────────────────────────────── */
export default function REPPage() {
  const [tab, setTab] = useState("new");
  const [generateType, setGenerateType] = useState("executive");
  const [client, setClient] = useState(null);
  const [projectTitle, setProjectTitle] = useState("");
  const [region, setRegion] = useState("");
  const [country, setCountry] = useState("");
  const [clientType, setClientType] = useState("");
  const [productType, setProductType] = useState("");
  const [clientObjectives, setClientObjectives] = useState("");
  const [solutionOverview, setSolutionOverview] = useState("");
  const [uploadedFile, setUploadedFile] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [snack, setSnack] = useState({ open: false, msg: "", severity: "success" });
  const fileInputRef = useRef();

  const countries = region ? (COUNTRIES_BY_REGION[region] || []) : [];

  const handleRegionChange = (val) => { setRegion(val); setCountry(""); };

  const handleFileDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer?.files?.[0] || e.target?.files?.[0];
    if (file) {
      setUploadedFile({ name: file.name, size: `${(file.size / 1024).toFixed(2)}kb` });
      setSnack({ open: true, msg: `"${file.name}" uploaded successfully.`, severity: "success" });
    }
  };

  const handleGenerate = () => {
    if (!client || !projectTitle || !region || !country || !clientType || !productType) {
      setSnack({ open: true, msg: "Please fill in all required fields.", severity: "error" }); return;
    }
    setSnack({ open: true, msg: "Generating AI Responses… This may take a moment.", severity: "info" });
  };

  const handleDownload = () => {
    const blob = new Blob(["RFP Question 1,Answer\nRFP Question 2,Answer\n"], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "RFP_Template.csv"; a.click();
    URL.revokeObjectURL(url);
    setSnack({ open: true, msg: "Excel template downloaded.", severity: "success" });
  };

  const [tasksOpen, setTasksOpen] = useState(false);

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ minHeight: "100vh", bgcolor: "#fff" }}>
        <MyTasksDrawer open={tasksOpen} onClose={() => setTasksOpen(false)} />
        <Header onMenuClick={() => {}} onTasksClick={() => setTasksOpen(true)} />

        <Box sx={{ bgcolor: "#F0F7FC", minHeight: "calc(100vh - 52px)" }}>
          <SubHeader tab={tab} setTab={setTab} />

          <Box sx={{ maxWidth: 1100, mx: "auto", px: "20px", pt: "12px", pb: "32px" }}>
            <Box sx={{ bgcolor: "#fff", boxShadow: "0px 1px 4px rgba(0,0,0,0.15)", borderRadius: "12px", px: { xs: "20px", md: "160px" }, py: "20px", display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}>

              {tab === "prev" ? (
                <PreviousTab />
              ) : (
                <>
                  {/* Instruction */}
                  <Box sx={{ width: 640, px: 2, py: "12px", bgcolor: "#fff", border: "1px solid #CCCCCC", borderRadius: "12px" }}>
                    <Typography sx={{ fontFamily: FONT, fontSize: 14, color: "#0F172A", lineHeight: "22px" }}>
                      Select what you'd like to generate, fill in the project details and I'll surface matching case studies, past win stories and pre-approved content.
                    </Typography>
                  </Box>

                  {/* ── SECTION 1: What to generate ── */}
                  <Box sx={{ width: 640, border: "1px solid #E2E8F0", borderRadius: "11px", overflow: "hidden", bgcolor: "#fff" }}>
                    <Box sx={{ px: 2, height: 44, bgcolor: "#F5F5F5", borderBottom: "1px solid #E2E8F0", display: "flex", alignItems: "center" }}>
                      <Typography sx={{ fontFamily: FONT, fontWeight: 700, fontSize: 14, color: "#344358", textTransform: "uppercase", letterSpacing: 0.49 }}>
                        What would you like AI to generate? <span style={{ color: "#E00A15" }}>*</span>
                      </Typography>
                    </Box>
                    <RadioGroup value={generateType} onChange={(e) => setGenerateType(e.target.value)}>
                      {[
                        { value: "executive", label: "Executive Summary only" },
                        { value: "rfp",       label: "RFP Questionnaires only" },
                        { value: "both",      label: "Both Executive Summary and RFP Questionnaires" },
                      ].map(({ value, label }) => (
                        <Box key={value} sx={{ px: 2, height: 45, borderBottom: "1px solid #F1F5F9", display: "flex", alignItems: "center" }}>
                          <FormControlLabel
                            value={value}
                            control={<Radio size="small" sx={{ color: "#CCCCCC", "&.Mui-checked": { color: BRAND } }} />}
                            label={<Typography sx={{ fontFamily: FONT, fontSize: 14, color: "#262626", lineHeight: "22px" }}>{label}</Typography>}
                            sx={{ m: 0 }}
                          />
                        </Box>
                      ))}
                    </RadioGroup>
                  </Box>

                  {/* ── SECTION 2: Project Information ── */}
                  <Box sx={{ width: 640, border: "1px solid #E2E8F0", borderRadius: "11px", overflow: "hidden", bgcolor: "#fff" }}>
                    <Box sx={{ px: 2, height: 46, bgcolor: "#F5F5F5", borderBottom: "1px solid #E2E8F0", display: "flex", alignItems: "center" }}>
                      <Typography sx={{ fontFamily: FONT, fontWeight: 700, fontSize: 12.25, color: "#344358", textTransform: "uppercase", letterSpacing: 0.49 }}>
                        Project Information <span style={{ color: "#E00A15" }}>*</span>
                      </Typography>
                    </Box>
                    <Box sx={{ p: 2, display: "flex", flexDirection: "column", gap: "12px" }}>

                      {/* Client search autocomplete */}
                      <Box>
                        <Typography sx={{ fontFamily: FONT, fontSize: 12, fontWeight: 500, color: "#4D4D4D", mb: 0.75, display: "flex", alignItems: "center", gap: 0.5 }}>
                          Search <span style={{ color: "#CA0913" }}>*</span>
                        </Typography>
                        <Autocomplete
                          options={CLIENTS}
                          getOptionLabel={(o) => `${o.name} (${o.id})`}
                          value={client}
                          onChange={(_, val) => setClient(val)}
                          renderOption={(props, option) => (
                            <Box component="li" {...props} sx={{ display: "flex", alignItems: "center", gap: 1, fontFamily: FONT, fontSize: 14 }}>
                              <Box sx={{ width: 18, height: 18, borderRadius: "50%", bgcolor: option.type === "G" ? "#14A800" : BRAND, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                                <Typography sx={{ fontFamily: FONT, fontSize: 9, color: "#fff", fontWeight: 700 }}>{option.type}</Typography>
                              </Box>
                              <Box>
                                <Typography sx={{ fontFamily: FONT, fontSize: 13, color: "#0D0D0D" }}>{option.name}</Typography>
                                <Typography sx={{ fontFamily: FONT, fontSize: 11, color: "#5C6B7D" }}>{option.id}</Typography>
                              </Box>
                            </Box>
                          )}
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              placeholder="Search Client"
                              size="small"
                              InputProps={{ ...params.InputProps, startAdornment: <SearchSVG /> }}
                              sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px", bgcolor: "#FBFBFB", fontFamily: FONT, "& fieldset": { borderColor: "#D9D9D9" } } }}
                            />
                          )}
                        />
                        <Box sx={{ display: "flex", alignItems: "center", gap: "4px", mt: "5px", flexWrap: "wrap" }}>
                          <Typography sx={{ fontFamily: FONT, fontSize: 10.5, color: "#5C6B7D" }}>Use a client name, or enter an ID (e.g.</Typography>
                          <Typography sx={{ fontFamily: FONT, fontSize: 10.5, color: "#0F172A" }}>CLI-4201</Typography>
                          <Box sx={{ width: 13, height: 13, bgcolor: "#14A800", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <Typography sx={{ fontFamily: FONT, fontSize: 8, color: "#fff", fontWeight: 700 }}>G</Typography>
                          </Box>
                          <Typography sx={{ fontFamily: FONT, fontSize: 10.5, color: "#5C6B7D" }}>or group or</Typography>
                          <Typography sx={{ fontFamily: FONT, fontSize: 10.5, color: "#0F172A" }}>GRP-0012</Typography>
                          <Box sx={{ width: 13, height: 13, bgcolor: BRAND, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <Typography sx={{ fontFamily: FONT, fontSize: 8, color: "#fff", fontWeight: 700 }}>C</Typography>
                          </Box>
                          <Typography sx={{ fontFamily: FONT, fontSize: 10.5, color: "#5C6B7D" }}>to locate the exact entity.</Typography>
                        </Box>
                      </Box>

                      {/* Project Title */}
                      <Box>
                        <Typography sx={{ fontFamily: FONT, fontSize: 12, fontWeight: 500, color: "#4D4D4D", mb: 0.75 }}>Project Title <span style={{ color: "#CA0913" }}>*</span></Typography>
                        <TextField fullWidth placeholder="Project title" variant="outlined" size="small" value={projectTitle} onChange={(e) => setProjectTitle(e.target.value)}
                          sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px", bgcolor: "#FBFBFB", fontFamily: FONT, fontSize: 14, "& fieldset": { borderColor: "#CCCCCC" } } }} />
                      </Box>

                      {/* Region + Country */}
                      <Box sx={{ display: "flex", gap: 2 }}>
                        <Box sx={{ flex: 1 }}>
                          <Typography sx={{ fontFamily: FONT, fontSize: 12, fontWeight: 500, color: "#4D4D4D", mb: 0.75 }}>Region <span style={{ color: "#CA0913" }}>*</span></Typography>
                          <StyledSelect value={region} onChange={handleRegionChange} options={REGIONS} placeholder="Select region" />
                        </Box>
                        <Box sx={{ flex: 1 }}>
                          <Typography sx={{ fontFamily: FONT, fontSize: 12, fontWeight: 500, color: "#4D4D4D", mb: 0.75 }}>Country <span style={{ color: "#CA0913" }}>*</span></Typography>
                          <StyledSelect value={country} onChange={setCountry} options={countries} placeholder={region ? "Select country" : "Select region first"} />
                        </Box>
                      </Box>

                      {/* Client Type + Product Type */}
                      <Box sx={{ display: "flex", gap: 2 }}>
                        <Box sx={{ flex: 1 }}>
                          <Typography sx={{ fontFamily: FONT, fontSize: 12, fontWeight: 500, color: "#4D4D4D", mb: 0.75 }}>Client Type <span style={{ color: "#CA0913" }}>*</span></Typography>
                          <StyledSelect value={clientType} onChange={setClientType} options={CLIENT_TYPES} placeholder="Select client type" />
                        </Box>
                        <Box sx={{ flex: 1 }}>
                          <Typography sx={{ fontFamily: FONT, fontSize: 12, fontWeight: 500, color: "#4D4D4D", mb: 0.75 }}>Product Type <span style={{ color: "#CA0913" }}>*</span></Typography>
                          <StyledSelect value={productType} onChange={setProductType} options={PRODUCT_TYPES} placeholder="Select product type" />
                        </Box>
                      </Box>

                    </Box>
                  </Box>

                  {/* ── SECTION 3: Executive Summary Details ── */}
                  {(generateType === "executive" || generateType === "both") && (
                    <Box sx={{ width: 640, border: "1px solid #E2E8F0", borderRadius: "11px", overflow: "hidden", bgcolor: "#fff" }}>

                      {/* Section header */}
                      <Box sx={{ px: 2, height: 46, bgcolor: "#F5F5F5", borderBottom: "1px solid #E2E8F0", display: "flex", alignItems: "center" }}>
                        <Typography sx={{ fontFamily: FONT, fontWeight: 700, fontSize: 12.25, color: "#344358", textTransform: "uppercase", letterSpacing: 0.49 }}>
                          Executive Summary Details <span style={{ color: "#E00A15" }}>*</span>
                        </Typography>
                      </Box>

                      <Box sx={{ p: "16px", display: "flex", flexDirection: "column", gap: "20px" }}>

                        {/* ── Client Objectives field ── */}
                        <Box>
                          {/* Label row */}
                          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: "8px" }}>
                            <Typography sx={{ fontFamily: FONT, fontSize: 14, fontWeight: 700, color: "#344358" }}>
                              Client Objectives <span style={{ color: "#DC2626" }}>*</span>
                            </Typography>
                            {/* Toolbar: pencil | Ask AI | sparkle | divider | undo | redo */}
                            <Box sx={{ display: "flex", alignItems: "center", gap: "6px" }}>
                              {/* Pencil edit */}
                              <Box sx={{ width: 30, height: 30, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "6px", border: "1px solid #E2E8F0", cursor: "pointer", "&:hover": { bgcolor: "#f5f5f5" } }}>
                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                  <path d="M9.5 2.5l2 2L4 12H2v-2L9.5 2.5z" stroke="#5C6B7D" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </Box>
                              {/* Ask AI pill */}
                              <Box onClick={() => {
                                const txt = "The client seeks to optimise their cash management operations across Asia Pacific, reduce transaction costs by 20%, and gain real-time visibility into liquidity positions to support strategic decision-making.";
                                setClientObjectives(txt);
                                setSnack({ open: true, msg: "AI generated client objectives.", severity: "success" });
                              }} sx={{ display: "flex", alignItems: "center", gap: "5px", px: "10px", py: "4px", bgcolor: "#E5F1FC", border: "1px solid #68ABF2", borderRadius: "99px", cursor: "pointer", "&:hover": { bgcolor: "#CCE3FA" } }}>
                                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                  <rect x="1" y="1" width="10" height="8" rx="1.5" stroke={BRAND} strokeWidth="1.1" />
                                  <path d="M3 10l1 1.5 1-1.5" fill={BRAND} />
                                  <path d="M3.5 4.5h5M3.5 6.5h3" stroke={BRAND} strokeWidth="0.9" strokeLinecap="round" />
                                </svg>
                                <Typography sx={{ fontFamily: FONT, fontSize: 12, fontWeight: 500, color: BRAND, lineHeight: "16px" }}>Ask AI</Typography>
                              </Box>
                              {/* Sparkle */}
                              <Box sx={{ width: 30, height: 30, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "6px", border: "1px solid #E2E8F0", cursor: "pointer", "&:hover": { bgcolor: "#f5f5f5" } }}>
                                <SparkleSVG color={BRAND} size={14} />
                              </Box>
                              {/* Divider */}
                              <Box sx={{ width: "1px", height: 20, bgcolor: "#E2E8F0", mx: "2px" }} />
                              {/* Undo */}
                              <Box sx={{ width: 30, height: 30, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "6px", border: "1px solid #E2E8F0", cursor: clientObjectives ? "pointer" : "default", opacity: clientObjectives ? 1 : 0.4, "&:hover": clientObjectives ? { bgcolor: "#f5f5f5" } : {} }}
                                onClick={() => clientObjectives && setClientObjectives("")}>
                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                  <path d="M2 6a5 5 0 105 5" stroke="#5C6B7D" strokeWidth="1.2" strokeLinecap="round" />
                                  <path d="M2 3v3h3" stroke="#5C6B7D" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </Box>
                              {/* Redo */}
                              <Box sx={{ width: 30, height: 30, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "6px", border: "1px solid #E2E8F0", cursor: "default", opacity: 0.4 }}>
                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                  <path d="M12 6a5 5 0 11-5 5" stroke="#5C6B7D" strokeWidth="1.2" strokeLinecap="round" />
                                  <path d="M12 3v3H9" stroke="#5C6B7D" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </Box>
                            </Box>
                          </Box>
                          {/* White bordered textarea card */}
                          <Box sx={{ border: "1px solid #CCCCCC", borderRadius: "8px", bgcolor: "#fff", overflow: "hidden" }}>
                            <TextField
                              fullWidth multiline rows={4}
                              value={clientObjectives}
                              onChange={(e) => setClientObjectives(e.target.value)}
                              placeholder="Summarise the client's main goals, challenges or pain points. What are they trying to achieve in this RFP?"
                              variant="outlined"
                              sx={{
                                "& .MuiOutlinedInput-root": { bgcolor: "#fff", fontFamily: FONT, fontSize: 14, borderRadius: "8px", "& fieldset": { border: "none" } },
                                "& textarea": { fontFamily: FONT, fontSize: 14, color: "#344358", lineHeight: "22px", p: "12px 14px" },
                                "& textarea::placeholder": { color: "#A6A6A6", opacity: 1 },
                              }}
                            />
                          </Box>
                          {/* Hint */}
                          <Typography sx={{ fontFamily: FONT, fontSize: 11, color: "#5C6B7D", mt: "6px" }}>
                            Describe what the client is trying to achieve through this RFP.
                          </Typography>
                        </Box>

                        {/* ── Solution Overview field ── */}
                        <Box>
                          {/* Label row */}
                          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: "8px" }}>
                            <Typography sx={{ fontFamily: FONT, fontSize: 14, fontWeight: 700, color: "#344358" }}>
                              Solution Overview <span style={{ color: "#DC2626" }}>*</span>
                            </Typography>
                            <Box sx={{ display: "flex", alignItems: "center", gap: "6px" }}>
                              <Box sx={{ width: 30, height: 30, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "6px", border: "1px solid #E2E8F0", cursor: "pointer", "&:hover": { bgcolor: "#f5f5f5" } }}>
                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                  <path d="M9.5 2.5l2 2L4 12H2v-2L9.5 2.5z" stroke="#5C6B7D" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </Box>
                              <Box onClick={() => {
                                const txt = "We propose an integrated transaction banking platform combining real-time cash visibility, automated liquidity management, and AI-driven FX hedging tailored to the client's operational footprint across 12 markets.";
                                setSolutionOverview(txt);
                                setSnack({ open: true, msg: "AI generated solution overview.", severity: "success" });
                              }} sx={{ display: "flex", alignItems: "center", gap: "5px", px: "10px", py: "4px", bgcolor: "#E5F1FC", border: "1px solid #68ABF2", borderRadius: "99px", cursor: "pointer", "&:hover": { bgcolor: "#CCE3FA" } }}>
                                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                  <rect x="1" y="1" width="10" height="8" rx="1.5" stroke={BRAND} strokeWidth="1.1" />
                                  <path d="M3 10l1 1.5 1-1.5" fill={BRAND} />
                                  <path d="M3.5 4.5h5M3.5 6.5h3" stroke={BRAND} strokeWidth="0.9" strokeLinecap="round" />
                                </svg>
                                <Typography sx={{ fontFamily: FONT, fontSize: 12, fontWeight: 500, color: BRAND, lineHeight: "16px" }}>Ask AI</Typography>
                              </Box>
                              <Box sx={{ width: 30, height: 30, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "6px", border: "1px solid #E2E8F0", cursor: "pointer", "&:hover": { bgcolor: "#f5f5f5" } }}>
                                <SparkleSVG color={BRAND} size={14} />
                              </Box>
                              <Box sx={{ width: "1px", height: 20, bgcolor: "#E2E8F0", mx: "2px" }} />
                              <Box sx={{ width: 30, height: 30, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "6px", border: "1px solid #E2E8F0", cursor: solutionOverview ? "pointer" : "default", opacity: solutionOverview ? 1 : 0.4, "&:hover": solutionOverview ? { bgcolor: "#f5f5f5" } : {} }}
                                onClick={() => solutionOverview && setSolutionOverview("")}>
                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                  <path d="M2 6a5 5 0 105 5" stroke="#5C6B7D" strokeWidth="1.2" strokeLinecap="round" />
                                  <path d="M2 3v3h3" stroke="#5C6B7D" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </Box>
                              <Box sx={{ width: 30, height: 30, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "6px", border: "1px solid #E2E8F0", cursor: "default", opacity: 0.4 }}>
                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                  <path d="M12 6a5 5 0 11-5 5" stroke="#5C6B7D" strokeWidth="1.2" strokeLinecap="round" />
                                  <path d="M12 3v3H9" stroke="#5C6B7D" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </Box>
                            </Box>
                          </Box>
                          {/* White bordered textarea card */}
                          <Box sx={{ border: "1px solid #CCCCCC", borderRadius: "8px", bgcolor: "#fff", overflow: "hidden" }}>
                            <TextField
                              fullWidth multiline rows={4}
                              value={solutionOverview}
                              onChange={(e) => setSolutionOverview(e.target.value)}
                              placeholder="Outline the overarching solution or approach we will deliver to the client. Focus on how our solution addresses the client's goals and adds value."
                              variant="outlined"
                              sx={{
                                "& .MuiOutlinedInput-root": { bgcolor: "#fff", fontFamily: FONT, fontSize: 14, borderRadius: "8px", "& fieldset": { border: "none" } },
                                "& textarea": { fontFamily: FONT, fontSize: 14, color: "#344358", lineHeight: "22px", p: "12px 14px" },
                                "& textarea::placeholder": { color: "#A6A6A6", opacity: 1 },
                              }}
                            />
                          </Box>
                        </Box>

                      </Box>
                    </Box>
                  )}

                  {/* ── SECTION 4: RFP Questionnaires ── */}
                  {(generateType === "rfp" || generateType === "both") && (
                    <Box sx={{ width: 640, border: "1px solid #E2E8F0", borderRadius: "11px", overflow: "hidden", bgcolor: "#fff" }}>
                      <Box sx={{ px: 2, height: 46, bgcolor: "#F5F5F5", borderBottom: "1px solid #E2E8F0", display: "flex", alignItems: "center" }}>
                        <Typography sx={{ fontFamily: FONT, fontWeight: 700, fontSize: 12.25, color: "#344358", textTransform: "uppercase", letterSpacing: 0.49 }}>
                          RFP Questionnaires <span style={{ color: "#E00A15" }}>*</span>
                        </Typography>
                      </Box>
                      <Box sx={{ p: 2, display: "flex", flexDirection: "column", gap: "16px" }}>

                        {/* Step 1 */}
                        <Box sx={{ display: "flex", alignItems: "flex-start", gap: "12px", pb: 2, borderBottom: "1px solid #E2E8F0" }}>
                          <StepBadge n="1" />
                          <Box sx={{ flex: 1 }}>
                            <Typography sx={{ fontFamily: FONT, fontSize: 12.25, fontWeight: 700, color: "#0F172A", mb: "4px" }}>Download the RFP questions template</Typography>
                            <Typography sx={{ fontFamily: FONT, fontSize: 10.5, color: "#5C6B7D", mb: "12px", lineHeight: "15.75px" }}>
                              Fill in your client's RFP questions in the provided Excel template, then upload it below for AI to generate responses.
                            </Typography>
                            <Box onClick={handleDownload} sx={{ display: "inline-flex", alignItems: "center", gap: "8px", px: "14px", py: "8px", bgcolor: "#fff", border: "1px solid #E2E8F0", borderRadius: "7px", cursor: "pointer", "&:hover": { bgcolor: "#f5f5f5" } }}>
                              <DownloadSVG />
                              <Typography sx={{ fontFamily: FONT, fontSize: 12.25, fontWeight: 700, color: "#344358" }}>Download Excel Template</Typography>
                            </Box>
                          </Box>
                        </Box>

                        {/* Step 2 */}
                        <Box sx={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                          <StepBadge n="2" />
                          <Box sx={{ flex: 1 }}>
                            <Typography sx={{ fontFamily: FONT, fontSize: 12.25, fontWeight: 700, color: "#0F172A", mb: "12px" }}>Upload your completed template</Typography>
                            <Typography sx={{ fontFamily: FONT, fontSize: 12, fontWeight: 500, color: "#4D4D4D", mb: "8px" }}>Upload document</Typography>

                            {/* Drop zone */}
                            <input ref={fileInputRef} type="file" accept=".jpg,.jpeg,.png,.pdf,.zip" style={{ display: "none" }} onChange={handleFileDrop} />
                            <Box
                              onClick={() => fileInputRef.current?.click()}
                              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                              onDragLeave={() => setDragOver(false)}
                              onDrop={handleFileDrop}
                              sx={{ px: "12px", py: "24px", bgcolor: dragOver ? "#e8f3ff" : "#F9F9F9", border: `1px ${dragOver ? "dashed" : "solid"} ${dragOver ? BRAND : "#CCCCCC"}`, borderRadius: "6px", textAlign: "center", cursor: "pointer", mb: "16px", transition: "all 0.15s" }}
                            >
                              <Typography sx={{ fontFamily: FONT, fontSize: 14, color: "#333", lineHeight: "22px" }}>
                                Drag and drop files here to upload, or <span style={{ color: BRAND }}>browse</span>
                              </Typography>
                              <Typography sx={{ fontFamily: FONT, fontSize: 12, color: "#595959", lineHeight: "16px", mt: "4px" }}>
                                Accepted file formats: JPG, PNG, PDF, ZIP up to 10MB per file
                              </Typography>
                            </Box>

                            {/* Uploaded file */}
                            {uploadedFile && (
                              <Box sx={{ display: "flex", alignItems: "center", gap: "8px", p: "12px", bgcolor: "#fff", border: "1px solid #CCCCCC", borderRadius: "6px" }}>
                                <Box sx={{ flexShrink: 0 }}><DocSVG /></Box>
                                <Box sx={{ flex: 1 }}>
                                  <Typography sx={{ fontFamily: FONT, fontSize: 14, fontWeight: 500, color: "#012246", lineHeight: "22px" }}>{uploadedFile.name}</Typography>
                                  <Typography sx={{ fontFamily: FONT, fontSize: 12, color: "#595959", lineHeight: "16px" }}>{uploadedFile.size} / {uploadedFile.size}</Typography>
                                </Box>
                                <Box onClick={() => setUploadedFile(null)} sx={{ cursor: "pointer", p: "4px", borderRadius: "4px", "&:hover": { bgcolor: "#fee2e2" } }}>
                                  <TrashSVG />
                                </Box>
                              </Box>
                            )}
                          </Box>
                        </Box>

                      </Box>
                    </Box>
                  )}

                  {/* ── Generate Button ── */}
                  <Box sx={{ width: 640, py: "9px", bgcolor: BRAND, borderRadius: "32px", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", cursor: "pointer", "&:hover": { bgcolor: "#0360C7" }, transition: "background 0.15s" }} onClick={handleGenerate}>
                    <SparkleSVG color="#fff" size={16} />
                    <Typography sx={{ fontFamily: FONT, fontSize: 14, color: "#fff", lineHeight: "22px" }}>Generate AI Responses</Typography>
                  </Box>
                </>
              )}

            </Box>
          </Box>
        </Box>

        {/* Snackbar */}
        <Snackbar open={snack.open} autoHideDuration={3500} onClose={() => setSnack({ ...snack, open: false })} anchorOrigin={{ vertical: "bottom", horizontal: "center" }}>
          <Alert severity={snack.severity} onClose={() => setSnack({ ...snack, open: false })} sx={{ fontFamily: FONT, fontSize: 13 }}>
            {snack.msg}
          </Alert>
        </Snackbar>

      </Box>
    </ThemeProvider>
  );
}