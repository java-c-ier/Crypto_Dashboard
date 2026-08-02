import {
  Box, Flex, Icon, Stack, Text, Tooltip, useColorModeValue,
} from "@chakra-ui/react";
import { Link, useLocation } from "react-router-dom";
import { RxDashboard } from "react-icons/rx";
import { BsArrowDownUp } from "react-icons/bs";
import { BiSupport } from "react-icons/bi";
import { RiExchangeLine, RiPieChart2Line, RiBarChartBoxLine, RiQuestionLine } from "react-icons/ri";
import { useSidebar } from "../context/SidebarContext";

const mainLinks = [
  { icon: RxDashboard,       text: "Dashboard",   link: "/" },
  { icon: RiExchangeLine,    text: "Markets",      link: "/markets" },
  { icon: RiPieChart2Line,   text: "Portfolio",    link: "/portfolio" },
  { icon: RiBarChartBoxLine, text: "Analytics",    link: "/analytics" },
];

const tradingLinks = [
  { icon: BsArrowDownUp, text: "Transactions", link: "/transactions" },
];

const NavItem = ({ icon, text, link, isCollapsed }) => {
  const location = useLocation();
  const isActive = location.pathname === link;
  const activeBg    = useColorModeValue("teal.50", "rgba(20,184,166,0.12)");
  const activeColor = useColorModeValue("teal.700", "teal.300");
  const inactiveColor = useColorModeValue("gray.600", "gray.400");
  const hoverBg   = useColorModeValue("gray.100", "whiteAlpha.100");
  const hoverColor = useColorModeValue("gray.900", "white");

  return (
    <Tooltip label={isCollapsed ? text : ""} placement="right" hasArrow openDelay={200}>
      <Link to={link}>
        <Flex
          align="center"
          justify={isCollapsed ? "center" : "flex-start"}
          gap={3}
          px={isCollapsed ? 0 : 3}
          py={2.5}
          borderRadius="10px"
          borderLeft={!isCollapsed ? "3px solid" : "none"}
          borderLeftColor={isActive && !isCollapsed ? "teal.500" : "transparent"}
          bg={isActive ? activeBg : "transparent"}
          color={isActive ? activeColor : inactiveColor}
          transition="all 0.15s"
          _hover={{ bg: isActive ? activeBg : hoverBg, color: isActive ? activeColor : hoverColor }}
          cursor="pointer"
          w={isCollapsed ? "44px" : "full"}
          mx={isCollapsed ? "auto" : 0}
        >
          <Icon as={icon} boxSize="18px" flexShrink={0} />
          {!isCollapsed && (
            <Text fontSize="sm" fontWeight="500" lineHeight="1">{text}</Text>
          )}
        </Flex>
      </Link>
    </Tooltip>
  );
};

const SectionLabel = ({ label, collapsed }) => {
  const textSec = useColorModeValue("gray.400", "gray.500");
  const dividerBg = useColorModeValue("gray.100", "gray.700");
  if (collapsed) return <Box h="1px" bg={dividerBg} my={2} mx={2} />;
  return (
    <Text
      fontSize="10px" fontWeight="600" color={textSec}
      px={3} mb={2} mt={1} letterSpacing="0.1em" textTransform="uppercase"
    >
      {label}
    </Text>
  );
};

const Sidenav = ({ isMobile = false }) => {
  const { isCollapsed } = useSidebar();
  const collapsed = isMobile ? false : isCollapsed;

  const bg           = useColorModeValue("white", "gray.800");
  const border       = useColorModeValue("gray.200", "gray.700");
  const textPrimary  = useColorModeValue("gray.900", "white");

  const sidebarWidth = collapsed ? "72px" : "260px";

  return (
    <Box
      position={isMobile ? "relative" : "fixed"}
      left={0} top={0}
      h="100vh"
      w={sidebarWidth}
      bg={bg}
      borderRight="1px solid"
      borderRightColor={border}
      transition="width 0.3s ease"
      overflow="hidden"
      zIndex={isMobile ? 1 : 1000}
      display="flex"
      flexDirection="column"
    >
      {/* Logo */}
      <Flex
        align="center"
        h="64px"
        px={collapsed ? 0 : 5}
        justify={collapsed ? "center" : "flex-start"}
        borderBottom="1px solid"
        borderBottomColor={border}
        flexShrink={0}
      >
        <Flex
          w="40px" h="40px"
          borderRadius="12px"
          bgGradient="linear(135deg, teal.500, blue.500)"
          align="center" justify="center"
          boxShadow="0 4px 12px rgba(13,148,136,0.3)"
          flexShrink={0}
        >
          <Text fontSize="20px" color="white" lineHeight="1" fontWeight="900">₿</Text>
        </Flex>
        {!collapsed && (
          <Box ml={3} overflow="hidden" whiteSpace="nowrap">
            <Text fontWeight="700" fontSize="15px" color={textPrimary} letterSpacing="0.04em">
              Crypto Dashboard
            </Text>
          </Box>
        )}
      </Flex>

      {/* Nav */}
      <Box flex="1" overflowY="auto" py={4} px={collapsed ? 2 : 3}>
        <SectionLabel label="Menu" collapsed={collapsed} />
        <Stack spacing={1} mb={4}>
          {mainLinks.map((nav) => (
            <NavItem key={nav.text} {...nav} isCollapsed={collapsed} />
          ))}
        </Stack>

        <SectionLabel label="Trading" collapsed={collapsed} />
        <Stack spacing={1}>
          {tradingLinks.map((nav) => (
            <NavItem key={nav.text} {...nav} isCollapsed={collapsed} />
          ))}
        </Stack>
      </Box>

      {/* Bottom links */}
      <Box px={collapsed ? 2 : 3} pb={5} flexShrink={0}>
        <Box h="1px" bg={border} mb={3} />
        <Stack spacing={1}>
          <NavItem icon={RiQuestionLine} text="FAQ"     link="/faq"     isCollapsed={collapsed} />
          <NavItem icon={BiSupport}      text="Support" link="/support" isCollapsed={collapsed} />
        </Stack>
      </Box>
    </Box>
  );
};

export default Sidenav;
