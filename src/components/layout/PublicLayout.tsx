import { AppShell } from "@mantine/core";
import { Outlet } from "react-router";
import { Header } from "./Header";
import { Footer } from "./Footer";

export function PublicLayout() {
  return (
    <AppShell header={{ height: 64 }} padding={0}>
      <Header />
      <AppShell.Main>
        <Outlet />
        <Footer />
      </AppShell.Main>
    </AppShell>
  );
}
