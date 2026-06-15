/** @type {import('tailwindcss').Config} */
// Tokens del sistema "Editorial Evidence" portados del mockup de Stitch (DESIGN.md).
export default {
  content: ["./index.html", "./src/**/*.{js,html}"],
  theme: {
    extend: {
      colors: {
        primary: "#0B2A4A", // Midnight Navy — autoridad institucional
        "on-primary": "#ffffff",
        "primary-container": "#0b2a4a",
        "on-primary-container": "#a7bfe0", // aclarado vs. mockup para cumplir AA sobre navy
        "primary-fixed": "#d3e4ff",
        "on-primary-fixed": "#001c38",
        secondary: "#E84A3F", // Coral — acento de marca (texto grande, bordes, decorativo)
        "secondary-strong": "#c5372b", // Coral profundo — texto pequeño y botones (AA)
        "on-secondary": "#ffffff",
        "secondary-container": "#ff5b4e",
        surface: "#f8f9ff",
        "surface-bright": "#f8f9ff",
        "surface-dim": "#d1dbec",
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#eef4ff",
        "surface-container": "#e5eeff",
        "surface-container-high": "#dfe9fa",
        "surface-container-highest": "#d9e3f4",
        "surface-variant": "#d9e3f4",
        "on-surface": "#121c28",
        "on-surface-variant": "#43474e",
        "inverse-surface": "#27313e",
        "inverse-on-surface": "#eaf1ff",
        outline: "#74777f",
        "outline-variant": "#c4c6cf",
        error: "#ba1a1a",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        "display-lg": ["Inter", "sans-serif"],
        "headline-md": ["Inter", "sans-serif"],
        "headline-sm": ["Inter", "sans-serif"],
        "body-lg": ["Inter", "sans-serif"],
        "body-md": ["Inter", "sans-serif"],
        "label-md": ["Inter", "sans-serif"],
        caption: ["Inter", "sans-serif"],
      },
      fontSize: {
        "display-lg": ["48px", { lineHeight: "56px", letterSpacing: "-0.02em", fontWeight: "700" }],
        "display-lg-mobile": ["36px", { lineHeight: "44px", letterSpacing: "-0.02em", fontWeight: "700" }],
        "headline-md": ["30px", { lineHeight: "38px", letterSpacing: "-0.01em", fontWeight: "600" }],
        "headline-sm": ["24px", { lineHeight: "32px", fontWeight: "600" }],
        "body-lg": ["18px", { lineHeight: "28px", fontWeight: "400" }],
        "body-md": ["16px", { lineHeight: "24px", fontWeight: "400" }],
        "label-md": ["14px", { lineHeight: "20px", letterSpacing: "0.05em", fontWeight: "600" }],
        caption: ["12px", { lineHeight: "16px", fontWeight: "400" }],
      },
      spacing: {
        base: "8px",
        "margin-mobile": "16px",
        gutter: "24px",
        "margin-desktop": "64px",
      },
      borderRadius: {
        xl: "0.75rem",
      },
      maxWidth: {
        content: "1280px",
      },
    },
  },
  plugins: [],
};
