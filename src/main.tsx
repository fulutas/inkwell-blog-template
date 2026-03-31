import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { MantineProvider, createTheme, DEFAULT_THEME } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import "@mantine/dates/styles.css";
import "./styles/global.scss";
import { AuthProvider } from "@/context/AuthContext";
import { BlogProvider } from "@/context/BlogContext";
import { AppRouter } from "./AppRouter";

const theme = createTheme({
  primaryColor: "violet",
  fontFamily: "DM Sans, system-ui, sans-serif",
  headings: {
    fontFamily: "Playfair Display, Georgia, serif",
    fontWeight: "700",
  },
  defaultRadius: "md",
  colors: {
    ...DEFAULT_THEME.colors,
  },
  components: {
    Button: {
      defaultProps: { radius: "xl" },
    },
    TextInput: {
      defaultProps: { radius: "md" },
    },
    PasswordInput: {
      defaultProps: { radius: "md" },
    },
    Select: {
      defaultProps: { radius: "md" },
    },
    Textarea: {
      defaultProps: { radius: "md" },
    },
    Paper: {
      defaultProps: { radius: "lg" },
    },
    Card: {
      defaultProps: { radius: "lg" },
    },
  },
});

const root = document.getElementById("root")!;
createRoot(root).render(
  <>
    <MantineProvider theme={theme} defaultColorScheme="auto">
      <Notifications position="top-right" zIndex={9999} />
      <AuthProvider>
        <BlogProvider>
          <AppRouter />
        </BlogProvider>
      </AuthProvider>
    </MantineProvider>
  </>
);
