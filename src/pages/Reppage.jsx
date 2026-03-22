import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Toolbar, IconButton, Typography, Box, Divider,
  TextField, Select, MenuItem, FormControl, Radio, RadioGroup,
  FormControlLabel, InputAdornment, Avatar, Drawer
} from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import Header from "../components/Header";

/* ─── THEME ─────────────────────────────────────────── */
const theme = createTheme({
  palette: { mode: "light", primary: { main: "#0473EA" }, background: { default: "#F0F7FC", paper: "#fff" } },
  typography: { fontFamily: '"SC Prosper Sans", "Helvetica Neue", Arial, sans-serif' },
  components: {
    MuiAppBar: { styleOverrides: { root: { background: "#fff", color: "#333", boxShadow: "none", borderBottom: "1px solid #CCCCCC" } } },
    MuiOutlinedInput: { styleOverrides: { root: { borderRadius: 6, fontSize: 14, backgroundColor: "#FBFBFB" }, notchedOutline: { borderColor: "#CCCCCC" } } },
    MuiSelect: { styleOverrides: { select: { paddingTop: 9, paddingBottom: 9 } } },
    MuiFormLabel: { styleOverrides: { root: { fontSize: 12, fontWeight: 500, color: "#4D4D4D" } } },
  },
});

const FONT = '"SC Prosper Sans", "Helvetica Neue", Arial, sans-serif';
const BRAND = "#0473EA";
const REQ = <span style={{ color: "#E00A15" }}> *</span>;

/* ─── DUMMY DATA ─────────────────────────────────────── */
const regions = ["Asia Pacific", "Europe", "North America", "Latin America", "Middle East & Africa"];
const countries = ["Singapore", "United Kingdom", "United States", "India", "Australia", "Germany", "United Arab Emirates"];
const clientTypes = ["Corporate", "Financial Institution", "Government", "Individual"];
const productTypes = ["Trade Finance", "Cash Management", "FX & Payments", "Lending", "Advisory"];

/* ─── SVGs ───────────────────────────────────────────── */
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

const SparkleSVG = ({ color = "#0250A3", size = 10 }) => (
  <svg width={size} height={size} viewBox="0 0 10 10" fill="none">
    <path d="M5 0.5l1.2 3.3H9.5L6.9 5.8l1 3.2L5 7.4 2.1 9l1-3.2L.5 3.8h3.3z" fill={color} />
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
    <path d="M4.5 5c0-0.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5c0 .6-.37 1.12-.9 1.35L6 7v.5" stroke={BRAND} strokeWidth="1" strokeLinecap="round" />
    <circle cx="6" cy="9" r="0.5" fill={BRAND} />
  </svg>
);

const GlobeSVG = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
    <circle cx="20" cy="20" r="19" fill="url(#miniGrad)" stroke="rgba(4,115,234,0.21)" strokeWidth="1" />
    <defs>
      <radialGradient id="miniGrad" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="white" />
        <stop offset="100%" stopColor="rgba(229,241,252,0.8)" />
      </radialGradient>
    </defs>
    <rect x="7.8" y="3.51" width="24.65" height="28.84" rx="3" fill="#0473EA" />
    <rect x="5.55" y="22.38" width="17.88" height="14.61" rx="2" fill="#38D200" />
    <rect x="22.22" y="10.95" width="10.23" height="6.98" rx="1.5" fill="#38D200" />
  </svg>
);

/* ─── SHARED COMPONENTS ────────────────────────────── */
function Sidebar({ open, onClose }) {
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
      <Box sx={{ px: 2, py: "10px", borderBottom: "1px solid #CCCCCC", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
        <Typography sx={{ fontFamily: FONT, fontWeight: 500, fontSize: 14, color: "#333333", lineHeight: "16px" }}>
          Client Adviser
        </Typography>
        <Box
          onClick={onClose}
          sx={{ width: 36, height: 36, borderRadius: "99px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", "&:hover": { bgcolor: "#f5f5f5" } }}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M4 4l12 12M16 4L4 16" stroke="#666666" strokeWidth="1.67" strokeLinecap="round" />
          </svg>
        </Box>
      </Box>
      <Box sx={{ p: 2, flex: 1 }}>
        <Typography sx={{ fontSize: 14, color: "#666" }}>Sidebar Content...</Typography>
      </Box>
      <Box sx={{ borderTop: "1px solid #CCCCCC", p: 2 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Avatar sx={{ width: 32, height: 32, bgcolor: "#38D200" }}>SC</Avatar>
          <Box>
            <Typography sx={{ fontSize: 14, fontWeight: 500 }}>Sarah Chen</Typography>
            <Typography sx={{ fontSize: 12, color: "#666" }}>Relationship Manager</Typography>
          </Box>
        </Box>
      </Box>
    </Drawer>
  );
}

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

const StyledSelect = ({ placeholder, options, value, onChange }) => (
  <FormControl fullWidth size="small">
    <Select
      displayEmpty
      value={value}
      onChange={(e) => onChange(e.target.value)}
      IconComponent={ChevronDownSVG}
      sx={{ borderRadius: "6px", fontSize: 14, fontFamily: FONT, bgcolor: "#fff", "& .MuiOutlinedInput-notchedOutline": { borderColor: "#CCCCCC" }, height: 40 }}
    >
      <MenuItem value="" disabled>
        <Typography sx={{ fontFamily: FONT, fontSize: 14, color: "#999" }}>{placeholder}</Typography>
      </MenuItem>
      {options.map((opt) => (
        <MenuItem key={opt} value={opt}>{opt}</MenuItem>
      ))}
    </Select>
  </FormControl>
);

const FieldToolbar = () => (
  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
    <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, px: 1, py: "4px", border: `1px solid ${BRAND}`, borderRadius: "99px", cursor: "pointer", "&:hover": { bgcolor: "#f0f7ff" } }}>
      <AskAISVG />
      <Typography sx={{ fontFamily: FONT, fontSize: 12, color: BRAND, lineHeight: "16px" }}>Ask AI</Typography>
    </Box>
    <Box sx={{ width: 32, height: 32, border: "1px solid #CCCCCC", borderRadius: "99px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", "&:hover": { bgcolor: "#f5f5f5" } }}>
      <SparkleSVG color={BRAND} size={14} />
    </Box>
    <Box sx={{ width: 1, height: 24, bgcolor: "#CCCCCC", mx: 0.5 }} />
    <Box sx={{ display: "flex", gap: 0.5 }}>
      {["↺", "↻"].map((icon, i) => (
        <Box key={i} sx={{ px: 1, py: "4px", bgcolor: "#E5E5E5", border: "1px solid #CCCCCC", borderRadius: "99px", display: "flex", alignItems: "center", justifyContent: "center", opacity: 0.6 }}>
          <Typography sx={{ fontFamily: FONT, fontSize: 12, color: "#A6A6A6" }}>{icon}</Typography>
        </Box>
      ))}
    </Box>
  </Box>
);

const TextAreaField = ({ placeholder, rows = 5, value, onChange }) => (
  <TextField
    fullWidth multiline rows={rows} placeholder={placeholder}
    variant="outlined"
    value={value}
    onChange={(e) => onChange(e.target.value)}
    sx={{ "& .MuiOutlinedInput-root": { borderRadius: "7px", bgcolor: "#FBFBFB", fontSize: 14, fontFamily: FONT, "& fieldset": { borderColor: "#CCCCCC" } }, "& textarea": { fontFamily: FONT, fontSize: 14, color: "#0F172A" } }}
  />
);

/* ─── TOP BAR (tab switcher + globe) ─────────────────── */
function SubHeader() {
  const [tab, setTab] = useState("new");
  return (
    <Box sx={{ bgcolor: "transparent", px: "20px", pt: "12px", display: "flex", alignItems: "center", gap: 1, maxWidth: 976, mx: "auto" }}>
      <Box sx={{ flex: 1 }} />
      <Box sx={{ p: "5px", bgcolor: "#fff", borderRadius: "48px", border: "1px solid #D9D9D9", display: "flex" }}>
        {[
          { key: "new", label: "New RFP" },
          { key: "prev", label: "Previous", count: 3 },
        ].map(({ key, label, count }) => (
          <Box
            key={key}
            onClick={() => setTab(key)}
            sx={{
              px: 1, py: "4px", borderRadius: "48px", cursor: "pointer",
              bgcolor: tab === key ? "#E5F1FC" : "transparent",
              border: tab === key ? "1px solid #81B9F4" : "1px solid transparent",
              display: "flex", alignItems: "center", gap: 0.75,
            }}
          >
            <Typography sx={{ fontFamily: '"Inter", sans-serif', fontWeight: 500, fontSize: 14, color: tab === key ? "#0367D2" : "#00172E", lineHeight: "22px" }}>
              {label}
            </Typography>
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

/* ─── MAIN PAGE ──────────────────────────────────────── */
export default function REPPage() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [generateType, setGenerateType] = useState("executive");
  const [formData, setFormData] = useState({
    searchClient: "",
    projectTitle: "",
    region: "",
    country: "",
    clientType: "",
    productType: "",
    clientObjectives: "",
    solutionOverview: "",
  });

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleGenerate = () => {
    console.log("Generating with data:", { generateType, ...formData });
    alert("AI generation started!");
  };

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ minHeight: "100vh", bgcolor: "#fff" }}>
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <Header 
          onMenuClick={() => setSidebarOpen(true)} 
          showBreadcrumb={true} 
          showNewChat={true} 
        />

        <Box sx={{ bgcolor: "#F0F7FC", minHeight: "calc(100vh - 52px)" }}>
          <SubHeader />

          <Box sx={{ maxWidth: 976, px: "20px", pt: "12px", pb: "24px", mx: "auto" }}>
            <Box sx={{
              bgcolor: "#fff",
              boxShadow: "0px 1px 4px rgba(0,0,0,0.15)",
              borderRadius: "12px",
              px: { xs: "20px", sm: "100px", md: "220px" },
              py: "20px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "10px",
            }}>

              {/* Instruction box */}
              <Box sx={{ width: "100%", maxWidth: 640, px: 2, py: "12px", bgcolor: "#fff", border: "1px solid #CCCCCC", borderRadius: "12px" }}>
                <Typography sx={{ fontFamily: FONT, fontSize: 14, color: "#0F172A", lineHeight: "22px" }}>
                  Select what you'd like to generate, fill in the project details and I'll surface matching case studies, past win stories and pre-approved content.
                </Typography>
              </Box>

              {/* ── SECTION 1: What to generate ── */}
              <Box sx={{ width: "100%", maxWidth: 640, border: "1px solid #E2E8F0", borderRadius: "11px", overflow: "hidden", bgcolor: "#fff" }}>
                <Box sx={{ px: 2, height: 44, bgcolor: "#F5F5F5", borderBottom: "1px solid #E2E8F0", display: "flex", alignItems: "center" }}>
                  <Typography sx={{ fontFamily: FONT, fontWeight: 700, fontSize: 14, color: "#344358", textTransform: "uppercase", letterSpacing: 0.49 }}>
                    What would you like AI to generate?{REQ}
                  </Typography>
                </Box>
                <RadioGroup value={generateType} onChange={(e) => setGenerateType(e.target.value)}>
                  {[
                    { value: "executive", label: "Executive Summary only" },
                    { value: "rfp", label: "RFP Questionnaires only" },
                    { value: "both", label: "Both Executive Summary and RFP Questionnaires" },
                  ].map(({ value, label }) => (
                    <Box key={value} sx={{ px: 2, height: 45, borderBottom: "1px solid #F1F5F9", display: "flex", alignItems: "center" }}>
                      <FormControlLabel
                        value={value} control={<Radio size="small" sx={{ color: "#CCCCCC", "&.Mui-checked": { color: BRAND } }} />}
                        label={<Typography sx={{ fontFamily: FONT, fontSize: 14, color: "#262626", lineHeight: "22px" }}>{label}</Typography>}
                        sx={{ m: 0 }}
                      />
                    </Box>
                  ))}
                </RadioGroup>
              </Box>

              {/* ── SECTION 2: Project Information ── */}
              <Box sx={{ width: "100%", maxWidth: 640 }}>
                <SectionCard title="Project Information">
                  <Box sx={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    <Box>
                      <FieldLabel required>Search</FieldLabel>
                      <TextField
                        fullWidth placeholder="Search Client" variant="outlined" size="small"
                        value={formData.searchClient}
                        onChange={(e) => handleFieldChange("searchClient", e.target.value)}
                        slotProps={{
                          input: {
                            startAdornment: (
                              <InputAdornment position="start">
                                <SearchSVG />
                              </InputAdornment>
                            ),
                          },
                        }}
                        sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px", bgcolor: "#FBFBFB", fontFamily: FONT, fontSize: 14, "& fieldset": { borderColor: "#CCCCCC" } } }}
                      />
                    </Box>

                    <Box>
                      <FieldLabel required>Project Title</FieldLabel>
                      <TextField
                        fullWidth placeholder="Project title" variant="outlined" size="small"
                        value={formData.projectTitle}
                        onChange={(e) => handleFieldChange("projectTitle", e.target.value)}
                        sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px", bgcolor: "#FBFBFB", fontFamily: FONT, fontSize: 14, "& fieldset": { borderColor: "#CCCCCC" } } }}
                      />
                    </Box>

                    <Box sx={{ display: "flex", gap: 2 }}>
                      <Box sx={{ flex: 1 }}>
                        <FieldLabel required>Region</FieldLabel>
                        <StyledSelect 
                          placeholder="Select region" 
                          options={regions} 
                          value={formData.region}
                          onChange={(val) => handleFieldChange("region", val)}
                        />
                      </Box>
                      <Box sx={{ flex: 1 }}>
                        <FieldLabel required>Country</FieldLabel>
                        <StyledSelect 
                          placeholder="Select country" 
                          options={countries} 
                          value={formData.country}
                          onChange={(val) => handleFieldChange("country", val)}
                        />
                      </Box>
                    </Box>

                    <Box sx={{ display: "flex", gap: 2 }}>
                      <Box sx={{ flex: 1 }}>
                        <FieldLabel required>Client Type</FieldLabel>
                        <StyledSelect 
                          placeholder="Select client type" 
                          options={clientTypes} 
                          value={formData.clientType}
                          onChange={(val) => handleFieldChange("clientType", val)}
                        />
                      </Box>
                      <Box sx={{ flex: 1 }}>
                        <FieldLabel required>Product Type</FieldLabel>
                        <StyledSelect 
                          placeholder="Select product type" 
                          options={productTypes} 
                          value={formData.productType}
                          onChange={(val) => handleFieldChange("productType", val)}
                        />
                      </Box>
                    </Box>
                  </Box>
                </SectionCard>
              </Box>

              {/* ── SECTION 3: Executive Summary Details ── */}
              <Box sx={{ width: "100%", maxWidth: 640 }}>
                <SectionCard title="Executive Summary Details">
                  <Box sx={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    <Box>
                      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: "6px" }}>
                        <Typography sx={{ fontFamily: FONT, fontSize: 12.25, fontWeight: 500, color: "#344358" }}>
                          Client Objectives <span style={{ color: "#DC2626" }}>*</span>
                        </Typography>
                        <FieldToolbar />
                      </Box>
                      <TextAreaField 
                        placeholder="Summarise the client's main goals, challenges or pain points." 
                        value={formData.clientObjectives}
                        onChange={(val) => handleFieldChange("clientObjectives", val)}
                      />
                    </Box>

                    <Box>
                      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: "6px" }}>
                        <Typography sx={{ fontFamily: FONT, fontSize: 12.25, fontWeight: 500, color: "#344358" }}>
                          Solution Overview <span style={{ color: "#DC2626" }}>*</span>
                        </Typography>
                        <FieldToolbar />
                      </Box>
                      <TextAreaField 
                        placeholder="Outline the overarching solution or approach." 
                        value={formData.solutionOverview}
                        onChange={(val) => handleFieldChange("solutionOverview", val)}
                      />
                    </Box>
                  </Box>
                </SectionCard>
              </Box>

              {/* ── SECTION 4: RFP Questionnaires ── */}
              <Box sx={{ width: "100%", maxWidth: 640 }}>
                <SectionCard title="RFP Questionnaires">
                  <Box sx={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    <Box sx={{ display: "flex", alignItems: "flex-start", gap: "12px", borderBottom: "1px solid #E2E8F0", pb: 2 }}>
                      <Box sx={{ width: 22, height: 22, bgcolor: "#E5F1FC", border: "1px solid #81B9F4", borderRadius: "11px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, mt: "1px" }}>
                        <Typography sx={{ fontFamily: FONT, fontSize: 10, fontWeight: 700, color: "#034EA6" }}>1</Typography>
                      </Box>
                      <Box sx={{ flex: 1 }}>
                        <Typography sx={{ fontFamily: FONT, fontSize: 12.25, fontWeight: 700, color: "#0F172A", mb: "4px" }}>
                          Download the RFP questions template
                        </Typography>
                        <Box sx={{ display: "inline-flex", alignItems: "center", gap: "8px", px: "14px", py: "8px", bgcolor: "#fff", border: "1px solid #E2E8F0", borderRadius: "7px", cursor: "pointer", "&:hover": { bgcolor: "#f5f5f5" } }}>
                          <DownloadSVG />
                          <Typography sx={{ fontFamily: FONT, fontSize: 12.25, fontWeight: 700, color: "#344358" }}>Download Excel Template</Typography>
                        </Box>
                      </Box>
                    </Box>

                    <Box sx={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                      <Box sx={{ width: 22, height: 22, bgcolor: "#E5F1FC", border: "1px solid #81B9F4", borderRadius: "11px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, mt: "1px" }}>
                        <Typography sx={{ fontFamily: FONT, fontSize: 10, fontWeight: 700, color: "#034EA6" }}>2</Typography>
                      </Box>
                      <Box sx={{ flex: 1 }}>
                        <Typography sx={{ fontFamily: FONT, fontSize: 12.25, fontWeight: 700, color: "#0F172A", mb: "12px" }}>
                          Upload your completed template
                        </Typography>
                        <Box sx={{ px: "12px", py: "24px", bgcolor: "#F9F9F9", border: "1px solid #CCCCCC", borderRadius: "6px", textAlign: "center", cursor: "pointer", mb: "16px", "&:hover": { bgcolor: "#f0f7ff", borderColor: BRAND } }}>
                          <Typography sx={{ fontFamily: FONT, fontSize: 14, color: "#333", lineHeight: "22px" }}>
                            Drag and drop files here to upload, or <span style={{ color: BRAND }}>browse</span>
                          </Typography>
                        </Box>
                      </Box>
                    </Box>
                  </Box>
                </SectionCard>
              </Box>

              {/* ── Generate Button ── */}
              <Box sx={{ width: "100%", maxWidth: 640 }}>
                <Box 
                  onClick={handleGenerate}
                  sx={{ width: "100%", py: "9px", bgcolor: BRAND, borderRadius: "32px", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", cursor: "pointer", "&:hover": { bgcolor: "#0360C7" } }}>
                  <SparkleSVG color="#fff" size={16} />
                  <Typography sx={{ fontFamily: FONT, fontSize: 14, color: "#fff", lineHeight: "22px" }}>Generate AI Responses</Typography>
                </Box>
              </Box>

            </Box>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
