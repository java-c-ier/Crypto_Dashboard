import {
  Box, Button, Checkbox, Flex, FormControl, FormLabel, Grid,
  HStack, Icon, Input, Stack, Text, Textarea, useColorModeValue,
} from "@chakra-ui/react";
import { FiClock, FiMail, FiMessageCircle, FiPhone } from "react-icons/fi";
import { MdOutlineHeadsetMic } from "react-icons/md";
import DashboardLayout from "../../components/DashboardLayout";

const channelCards = [
  {
    icon: FiMail,
    label: "Email Support",
    desc: "Detailed queries & account issues",
    detail: "support@cryptodash.in",
    hours: "Response within 24 hrs",
    color: "blue.500",
    iconBg: "rgba(59,130,246,0.1)",
  },
  {
    icon: FiMessageCircle,
    label: "Live Chat",
    desc: "Fastest way to get help",
    detail: "Chat with us now",
    hours: "Mon–Fri · 9 AM – 6 PM IST",
    color: "teal.500",
    iconBg: "rgba(20,184,166,0.1)",
    active: true,
  },
  {
    icon: FiPhone,
    label: "Phone Support",
    desc: "Speak directly to an agent",
    detail: "+91 98765 43210",
    hours: "Mon–Fri · 10 AM – 5 PM IST",
    color: "green.500",
    iconBg: "rgba(34,197,94,0.1)",
  },
];

const Support = () => {
  const bg       = useColorModeValue("white", "gray.800");
  const border   = useColorModeValue("gray.200", "gray.700");
  const textPri  = useColorModeValue("gray.900", "white");
  const textSec  = useColorModeValue("gray.500", "gray.400");
  const inputBg  = useColorModeValue("gray.50", "gray.900");
  const rowHover = useColorModeValue("gray.50", "rgba(255,255,255,0.03)");

  return (
    <DashboardLayout title="Support">
      <Stack spacing={6} pb={8}>

        <Grid templateColumns={{ base: "1fr", xl: "2fr 3fr" }} gap={5} alignItems="stretch">

          {/* Channel cards — stacked vertically on the left, filling full height */}
          <Stack spacing={4} h="full" justify="space-between">
            {channelCards.map(({ icon, label, desc, detail, hours, color, iconBg, active }) => (
              <Box
                key={label}
                bg={bg} border="1px solid"
                borderColor={active ? "teal.300" : border}
                borderRadius="2xl" p={5}
                position="relative"
                transition="all 0.2s"
                _hover={{ boxShadow: "0 8px 24px rgba(0,0,0,0.08)", transform: "translateY(-2px)" }}
              >
                {active && (
                  <Box
                    position="absolute" top={3} right={3}
                    px={2} py={0.5}
                    bg="teal.50" _dark={{ bg: "rgba(20,184,166,0.15)" }}
                    borderRadius="full"
                  >
                    <Text fontSize="10px" fontWeight="700" color="teal.600" _dark={{ color: "teal.300" }}>
                      ONLINE
                    </Text>
                  </Box>
                )}
                <Flex w="44px" h="44px" borderRadius="12px" bg={iconBg} align="center" justify="center" mb={4}>
                  <Icon as={icon} fontSize="20px" color={color} />
                </Flex>
                <Text fontWeight="700" fontSize="md" color={textPri} mb={1}>{label}</Text>
                <Text fontSize="sm" color={textSec} mb={3}>{desc}</Text>
                <Text fontSize="sm" fontWeight="600" color={color}>{detail}</Text>
                <HStack spacing={1} mt={1}>
                  <Icon as={FiClock} fontSize="11px" color={textSec} />
                  <Text fontSize="11px" color={textSec}>{hours}</Text>
                </HStack>
              </Box>
            ))}
          </Stack>

          {/* Contact form — on the right */}
          <Box bg={bg} border="1px solid" borderColor={border} borderRadius="2xl" overflow="hidden">
          <Flex align="center" gap={3} px={6} py={4} borderBottom="1px solid" borderBottomColor={border}>
            <Flex
              w="40px" h="40px" borderRadius="12px"
              bg="rgba(20,184,166,0.1)" align="center" justify="center" flexShrink={0}
            >
              <Icon as={MdOutlineHeadsetMic} fontSize="20px" color="teal.500" />
            </Flex>
            <Box>
              <Text fontWeight="700" fontSize="md" color={textPri}>Contact Us</Text>
              <Text fontSize="xs" color={textSec}>Response within 24 hours</Text>
            </Box>
          </Flex>

          <Box p={6}>
            <Stack spacing={5}>
              <HStack spacing={4} flexDir={{ base: "column", md: "row" }} align="stretch">
                <FormControl>
                  <FormLabel fontSize="sm" fontWeight="600" color={textPri} mb={1.5}>First Name</FormLabel>
                  <Input
                    placeholder="Enter your first name"
                    bg={inputBg} border="1px solid" borderColor={border}
                    borderRadius="xl" fontSize="sm"
                    _focus={{ borderColor: "teal.400", boxShadow: "0 0 0 3px rgba(20,184,166,0.12)" }}
                  />
                </FormControl>
                <FormControl>
                  <FormLabel fontSize="sm" fontWeight="600" color={textPri} mb={1.5}>Last Name</FormLabel>
                  <Input
                    placeholder="Enter your last name"
                    bg={inputBg} border="1px solid" borderColor={border}
                    borderRadius="xl" fontSize="sm"
                    _focus={{ borderColor: "teal.400", boxShadow: "0 0 0 3px rgba(20,184,166,0.12)" }}
                  />
                </FormControl>
              </HStack>

              <FormControl>
                <FormLabel fontSize="sm" fontWeight="600" color={textPri} mb={1.5}>Email Address</FormLabel>
                <Input
                  type="email" placeholder="Enter your email"
                  bg={inputBg} border="1px solid" borderColor={border}
                  borderRadius="xl" fontSize="sm"
                  _focus={{ borderColor: "teal.400", boxShadow: "0 0 0 3px rgba(20,184,166,0.12)" }}
                />
              </FormControl>

              <FormControl>
                <FormLabel fontSize="sm" fontWeight="600" color={textPri} mb={1.5}>Subject</FormLabel>
                <Input
                  placeholder="e.g. Withdrawal issue, KYC query…"
                  bg={inputBg} border="1px solid" borderColor={border}
                  borderRadius="xl" fontSize="sm"
                  _focus={{ borderColor: "teal.400", boxShadow: "0 0 0 3px rgba(20,184,166,0.12)" }}
                />
              </FormControl>

              <FormControl>
                <FormLabel fontSize="sm" fontWeight="600" color={textPri} mb={1.5}>Message</FormLabel>
                <Textarea
                  placeholder="Describe your issue in detail…"
                  bg={inputBg} border="1px solid" borderColor={border}
                  borderRadius="xl" fontSize="sm" rows={5} resize="none"
                  _focus={{ borderColor: "teal.400", boxShadow: "0 0 0 3px rgba(20,184,166,0.12)" }}
                />
              </FormControl>

              <Checkbox defaultChecked colorScheme="teal" size="sm">
                <Text fontSize="sm" color={textSec}>
                  I agree with the{" "}
                  <Text as="span" color="teal.500" cursor="pointer" fontWeight="500">Terms & Conditions</Text>
                </Text>
              </Checkbox>

              <HStack spacing={3}>
                <Button colorScheme="teal" fontSize="sm" borderRadius="xl" flex="1" h="42px">
                  Send Message
                </Button>
                <Button
                  fontSize="sm" borderRadius="xl" flex="1" h="42px"
                  border="1px solid" borderColor={border} color={textSec}
                  _hover={{ bg: rowHover }}
                >
                  Book a Meeting
                </Button>
              </HStack>
            </Stack>
          </Box>
        </Box>

        </Grid>

      </Stack>
    </DashboardLayout>
  );
};

export default Support;
