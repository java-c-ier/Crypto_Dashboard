import { extendTheme, withDefaultColorScheme } from "@chakra-ui/react";

const config = { initialColorMode: "light", useSystemColorMode: false };

export const theme = extendTheme(
  {
    config,
    colors: {
      brand: {
        50:  "#F0FDFA", 100: "#CCFBF1", 200: "#99F6E4", 300: "#5EEAD4",
        400: "#2DD4BF", 500: "#14B8A6", 600: "#0D9488", 700: "#0F766E",
        800: "#115E59", 900: "#134E4A",
      },
      teal: {
        50:  "#F0FDFA", 100: "#CCFBF1", 200: "#99F6E4", 300: "#5EEAD4",
        400: "#2DD4BF", 500: "#14B8A6", 600: "#0D9488", 700: "#0F766E",
        800: "#115E59", 900: "#134E4A",
      },
      blue: {
        50:  "#EFF6FF", 100: "#DBEAFE", 200: "#BFDBFE", 300: "#93C5FD",
        400: "#60A5FA", 500: "#3B82F6", 600: "#2563EB", 700: "#1D4ED8",
        800: "#1E40AF", 900: "#1E3A8A",
      },
      green: {
        50:  "#F0FDF4", 100: "#DCFCE7", 200: "#BBF7D0", 300: "#86EFAC",
        400: "#4ADE80", 500: "#22C55E", 600: "#16A34A", 700: "#15803D",
        800: "#166534", 900: "#14532D",
      },
      amber: {
        50:  "#FFFBEB", 100: "#FEF3C7", 200: "#FDE68A", 300: "#FCD34D",
        400: "#FBBF24", 500: "#F59E0B", 600: "#D97706", 700: "#B45309",
        800: "#92400E", 900: "#78350F",
      },
      red: {
        50:  "#FFF1F2", 100: "#FFE4E6", 200: "#FECDD3", 300: "#FDA4AF",
        400: "#FB7185", 500: "#F43F5E", 600: "#E11D48", 700: "#BE123C",
        800: "#9F1239", 900: "#881337",
      },
      gray: {
        25:  "#FCFCFD", 50: "#F9FAFB", 100: "#F3F4F6", 200: "#E5E7EB",
        300: "#D1D5DB", 400: "#9CA3AF", 500: "#6B7280", 600: "#4B5563",
        700: "#374151", 800: "#1F2937", 900: "#111827", 950: "#030712",
      },
    },
    fonts: {
      heading: "'Outfit', sans-serif",
      body:    "'Outfit', sans-serif",
    },
    fontSizes: {
      xs: "12px", sm: "14px", md: "16px",
      lg: "18px", xl: "20px", "2xl": "24px",
      "3xl": "28px", "4xl": "32px",
    },
    styles: {
      global: (props) => ({
        body: {
          bg: props.colorMode === "dark" ? "gray.900" : "gray.50",
          color: props.colorMode === "dark" ? "white" : "gray.900",
          fontFamily: "'Outfit', sans-serif",
        },
        "*": { borderColor: props.colorMode === "dark" ? "gray.700" : "gray.200" },
        "::-webkit-scrollbar": { w: "4px", h: "4px" },
        "::-webkit-scrollbar-track": { bg: "transparent" },
        "::-webkit-scrollbar-thumb": { bg: "gray.300", borderRadius: "full" },
      }),
    },
    components: {
      Button: {
        baseStyle: { fontWeight: "600", borderRadius: "10px", transition: "all 0.2s" },
        variants: {
          solid: {
            _hover: { transform: "translateY(-1px)", boxShadow: "0 4px 12px rgba(13,148,136,0.3)" },
            _active: { transform: "translateY(0)" },
          },
          ghost: {
            _hover: { bg: "transparent" },
          },
        },
      },
      Input: {
        variants: {
          outline: {
            field: {
              borderRadius: "10px",
              borderColor: "gray.200",
              _dark: { borderColor: "gray.700", bg: "gray.800", color: "white" },
              _focus: { borderColor: "teal.400", boxShadow: "0 0 0 3px rgba(20,184,166,0.15)" },
            },
          },
        },
      },
      Textarea: {
        variants: {
          outline: {
            borderRadius: "10px", borderColor: "gray.200",
            _dark: { borderColor: "gray.700", bg: "gray.800" },
            _focus: { borderColor: "teal.400", boxShadow: "0 0 0 3px rgba(20,184,166,0.15)" },
          },
        },
      },
    },
  },
  withDefaultColorScheme({ colorScheme: "teal" })
);
