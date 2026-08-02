import {
  Box, Flex, HStack, Heading, Icon, IconButton, Input, InputGroup,
  InputLeftElement, Kbd, Stack, Text, useColorMode, useColorModeValue,
} from "@chakra-ui/react";
import { useEffect, useRef, useState } from "react";
import { FaBars } from "react-icons/fa";
import { FiBell, FiChevronDown, FiLogOut, FiMoon, FiSearch, FiSettings, FiSun, FiUser } from "react-icons/fi";
import { TbLayoutSidebarLeftCollapse, TbLayoutSidebarRightCollapse } from "react-icons/tb";
import { useSidebar } from "../context/SidebarContext";

const TopNav = ({ title }) => {
  const { isCollapsed, toggle, toggleMobile } = useSidebar();
  const { colorMode, toggleColorMode } = useColorMode();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const searchRef = useRef(null);

  const bg           = useColorModeValue("white", "gray.800");
  const border       = useColorModeValue("gray.200", "gray.700");
  const textPrimary  = useColorModeValue("gray.900", "white");
  const textSecondary = useColorModeValue("gray.500", "gray.400");
  const dropdownBg   = useColorModeValue("white", "gray.800");
  const dropdownHover = useColorModeValue("gray.50", "gray.700");
  const iconColor    = useColorModeValue("gray.500", "gray.400");
  const inputBg      = useColorModeValue("gray.50", "gray.900");
  const kbdBg        = useColorModeValue("gray.100", "gray.700");

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // ⌘K focus
  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  return (
    <Box
      position="sticky" top={0} zIndex={999}
      bg={bg}
      borderBottom="1px solid" borderBottomColor={border}
      boxShadow="0 1px 4px rgba(0,0,0,0.04)"
      flexShrink={0}
    >
      <Flex h="64px" align="center" justify="space-between" px={{ base: 4, md: 6 }}>

        {/* Left */}
        <HStack spacing={2}>
          {/* Mobile hamburger */}
          <IconButton
            icon={<Icon as={FaBars} />}
            onClick={toggleMobile}
            display={{ base: "flex", lg: "none" }}
            variant="ghost"
            size="sm"
            borderRadius="lg"
            color={iconColor}
            aria-label="Open menu"
          />
          {/* Desktop sidebar toggle */}
          <IconButton
            icon={<Icon as={isCollapsed ? TbLayoutSidebarRightCollapse : TbLayoutSidebarLeftCollapse} />}
            onClick={toggle}
            display={{ base: "none", lg: "flex" }}
            variant="ghost"
            size="sm"
            borderRadius="lg"
            color={iconColor}
            fontSize="18px"
            aria-label="Toggle sidebar"
          />
          <Heading fontWeight="600" fontSize={{ base: "17px", md: "20px" }} color={textPrimary}>
            {title}
          </Heading>
        </HStack>

        {/* Right */}
        <HStack spacing={1}>
          {/* Search — desktop only */}
          <InputGroup size="sm" maxW="260px" display={{ base: "none", xl: "flex" }} mr={2}>
            <InputLeftElement pointerEvents="none">
              <Icon as={FiSearch} color={iconColor} />
            </InputLeftElement>
            <Input
              ref={searchRef}
              placeholder="Search..."
              borderRadius="lg"
              bg={inputBg}
              border="1px solid"
              borderColor={border}
              fontSize="sm"
              _focus={{ borderColor: "teal.400", boxShadow: "0 0 0 3px rgba(20,184,166,0.12)" }}
              pr="60px"
            />
            <Box
              position="absolute" right="2" top="50%" transform="translateY(-50%)"
              display="flex" gap="1"
            >
              <Kbd fontSize="9px" bg={kbdBg} borderColor={border}>⌘</Kbd>
              <Kbd fontSize="9px" bg={kbdBg} borderColor={border}>K</Kbd>
            </Box>
          </InputGroup>

          {/* Theme toggle */}
          <IconButton
            icon={<Icon as={colorMode === "dark" ? FiSun : FiMoon} />}
            onClick={toggleColorMode}
            variant="ghost"
            size="sm"
            borderRadius="lg"
            color={iconColor}
            fontSize="17px"
            aria-label="Toggle theme"
          />

          {/* Notifications */}
          <Box position="relative">
            <IconButton
              icon={<Icon as={FiBell} />}
              variant="ghost"
              size="sm"
              borderRadius="lg"
              color={iconColor}
              fontSize="17px"
              aria-label="Notifications"
            />
            <Box
              position="absolute" top="1.5" right="1.5"
              w="7px" h="7px"
              bg="red.500"
              borderRadius="full"
              border="1.5px solid"
              borderColor={bg}
            />
          </Box>

          {/* User dropdown */}
          <Box position="relative" ref={dropdownRef}>
            <HStack
              spacing={2}
              cursor="pointer"
              px={2} py={1.5}
              borderRadius="xl"
              border="1px solid"
              borderColor={border}
              bg={inputBg}
              onClick={() => setDropdownOpen((v) => !v)}
              _hover={{ bg: dropdownHover }}
              transition="background 0.15s"
              ml={1}
            >
              <Flex
                w="32px" h="32px"
                borderRadius="full"
                bgGradient="linear(135deg, blue.500, green.500)"
                align="center" justify="center"
                flexShrink={0}
              >
                <Icon as={FiUser} fontSize="16px" color="white" />
              </Flex>
              <Box display={{ base: "none", md: "block" }} textAlign="left">
                <Text fontSize="13px" fontWeight="600" color={textPrimary} lineHeight="1.2">Jimut</Text>
              </Box>
              <Icon
                as={FiChevronDown}
                fontSize="14px"
                color={iconColor}
                transform={dropdownOpen ? "rotate(180deg)" : "rotate(0)"}
                transition="transform 0.2s"
                display={{ base: "none", md: "block" }}
              />
            </HStack>

            {/* Dropdown panel */}
            {dropdownOpen && (
              <Box
                position="absolute" right={0} top="calc(100% + 8px)"
                w="260px"
                bg={dropdownBg}
                borderRadius="2xl"
                boxShadow="0 20px 60px rgba(0,0,0,0.15)"
                border="1px solid"
                borderColor={border}
                zIndex={9999}
                overflow="hidden"
              >
                {/* Header */}
                <Flex align="center" gap={3} p={4} borderBottom="1px solid" borderBottomColor={border}>
                  <Flex
                    w="44px" h="44px"
                    borderRadius="full"
                    bgGradient="linear(135deg, blue.500, green.500)"
                    align="center" justify="center"
                    flexShrink={0}
                  >
                    <Icon as={FiUser} fontSize="22px" color="white" />
                  </Flex>
                  <Box>
                    <Text fontWeight="600" fontSize="sm" color={textPrimary}>Jimut Kumar</Text>
                  </Box>
                </Flex>

                {/* Menu items */}
                <Stack spacing={0} p={2}>
                  {[
                    { icon: FiUser,     label: "Edit Profile" },
                    { icon: FiSettings, label: "Account Settings" },
                    { icon: FiBell,     label: "Notifications" },
                  ].map(({ icon, label }) => (
                    <Flex
                      key={label}
                      align="center" gap={3}
                      px={3} py={2.5}
                      borderRadius="lg"
                      cursor="pointer"
                      color={textSecondary}
                      _hover={{ bg: dropdownHover, color: textPrimary }}
                      transition="all 0.15s"
                    >
                      <Icon as={icon} fontSize="16px" />
                      <Text fontSize="sm" fontWeight="500">{label}</Text>
                    </Flex>
                  ))}
                </Stack>

                {/* Sign out */}
                <Box px={2} pb={2} borderTop="1px solid" borderTopColor={border} pt={2}>
                  <Flex
                    align="center" gap={3}
                    px={3} py={2.5}
                    borderRadius="lg"
                    cursor="pointer"
                    color="red.500"
                    _hover={{ bg: "red.50", _dark: { bg: "rgba(239,68,68,0.1)" } }}
                    transition="all 0.15s"
                  >
                    <Icon as={FiLogOut} fontSize="16px" />
                    <Text fontSize="sm" fontWeight="500">Sign Out</Text>
                  </Flex>
                </Box>
              </Box>
            )}
          </Box>
        </HStack>
      </Flex>
    </Box>
  );
};

export default TopNav;
