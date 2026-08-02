import { Box, Drawer, DrawerContent, DrawerOverlay, useColorModeValue } from "@chakra-ui/react";
import { SidebarProvider, useSidebar } from "../context/SidebarContext";
import Sidenav from "./Sidenav";
import TopNav from "./TopNav";

const LayoutContent = ({ title, children }) => {
  const { isCollapsed, isMobileOpen, closeMobile } = useSidebar();
  const bodyBg = useColorModeValue("gray.50", "gray.900");
  const sideW = isCollapsed ? "72px" : "260px";

  return (
    <Box bg={bodyBg} minH="100vh">
      {/* Desktop fixed sidebar */}
      <Box display={{ base: "none", lg: "block" }}>
        <Sidenav />
      </Box>

      {/* Mobile drawer */}
      <Drawer isOpen={isMobileOpen} onClose={closeMobile} placement="left">
        <DrawerOverlay />
        <DrawerContent maxW="260px" p={0}>
          <Sidenav isMobile onClose={closeMobile} />
        </DrawerContent>
      </Drawer>

      {/* Main content — shifts right on desktop */}
      <Box
        ml={{ base: 0, lg: sideW }}
        transition="margin-left 0.3s ease"
        minH="100vh"
        display="flex"
        flexDirection="column"
      >
        <TopNav title={title} />
        <Box flex="1" px={{ base: 4, md: 6, xl: 8 }} py={{ base: 4, md: 6 }}>
          {children}
        </Box>
      </Box>
    </Box>
  );
};

const DashboardLayout = ({ title, children }) => (
  <SidebarProvider>
    <LayoutContent title={title}>{children}</LayoutContent>
  </SidebarProvider>
);

export default DashboardLayout;
