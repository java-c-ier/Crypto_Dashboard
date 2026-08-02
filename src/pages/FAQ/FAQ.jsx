import {
  Accordion, AccordionButton, AccordionIcon, AccordionItem, AccordionPanel,
  Badge, Box, Flex, Grid, Input, InputGroup, InputLeftElement,
  Stack, Text, useColorModeValue, Icon,
} from "@chakra-ui/react";
import { useState } from "react";
import { FiSearch } from "react-icons/fi";
import DashboardLayout from "../../components/DashboardLayout";

const categories = [
  {
    label: "Deposits & Withdrawals",
    color: "blue.500",
    bg: "rgba(59,130,246,0.1)",
    items: [
      {
        q: "How long does an INR withdrawal take?",
        a: "INR withdrawals via NEFT/IMPS are typically processed within 1–2 business hours on weekdays. Bank transfers may take up to 24 hours depending on your bank.",
      },
      {
        q: "What is the minimum deposit amount?",
        a: "The minimum INR deposit is ₹500. For crypto deposits there is no minimum — however transactions below the network fee threshold may not be credited.",
      },
      {
        q: "Why is my deposit not reflected?",
        a: "Crypto deposits require network confirmations (BTC: 3, ETH: 12, SOL: 32). INR deposits via UPI/NEFT can take up to 30 minutes during peak hours.",
      },
      {
        q: "Are there withdrawal fees?",
        a: "INR withdrawals are free up to 2 per day; ₹10 flat fee applies from the 3rd. Crypto withdrawal fees match the current network gas fee at time of processing.",
      },
    ],
  },
  {
    label: "Trading & Orders",
    color: "teal.500",
    bg: "rgba(20,184,166,0.1)",
    items: [
      {
        q: "What are the trading fees?",
        a: "Maker fee is 0.10% and taker fee is 0.15%. Volume-based discounts apply for users trading over ₹10L per month. Full schedule is in Account Settings.",
      },
      {
        q: "My transaction is stuck as 'Pending'. What should I do?",
        a: "Most pending transactions resolve within 30 minutes. If it has been over 2 hours, contact support with your Transaction ID.",
      },
      {
        q: "Can I cancel a trade order?",
        a: "Limit orders can be cancelled any time before execution. Market orders execute immediately and cannot be cancelled once placed.",
      },
      {
        q: "What order types are supported?",
        a: "We support Market, Limit, and Stop-Limit orders. Advanced order types (OCO, trailing stop) are available for verified users with a 30-day trading history.",
      },
    ],
  },
  {
    label: "Account & Security",
    color: "green.500",
    bg: "rgba(34,197,94,0.1)",
    items: [
      {
        q: "How do I enable two-factor authentication?",
        a: "Go to Account Settings → Security → Two-Factor Authentication. Set up via Google Authenticator, Authy, or SMS.",
      },
      {
        q: "How do I complete KYC verification?",
        a: "Go to Profile → KYC Verification. You will need a government-issued photo ID (Aadhaar/PAN/Passport) and a selfie. Verification usually completes within 2–4 hours.",
      },
      {
        q: "What should I do if I suspect unauthorised account access?",
        a: "Immediately change your password, revoke all active sessions from Security Settings, enable 2FA if not already done, and contact support with your concern.",
      },
    ],
  },
  {
    label: "Funds & Safety",
    color: "amber.500",
    bg: "rgba(245,158,11,0.1)",
    items: [
      {
        q: "Are my funds insured?",
        a: "95% of user funds are held in offline cold wallets. INR balances are held in regulated escrow accounts. We do not lend or invest user funds.",
      },
      {
        q: "What happens if the platform goes down?",
        a: "All balances are recorded on-chain and in segregated bank accounts. Your funds remain yours regardless of platform availability.",
      },
    ],
  },
];

const FAQ = () => {
  const [search, setSearch] = useState("");

  const bg       = useColorModeValue("white", "gray.800");
  const border   = useColorModeValue("gray.200", "gray.700");
  const textPri  = useColorModeValue("gray.900", "white");
  const textSec  = useColorModeValue("gray.500", "gray.400");
  const inputBg  = useColorModeValue("gray.50", "gray.900");
  const rowHover = useColorModeValue("gray.50", "rgba(255,255,255,0.03)");

  const q = search.toLowerCase().trim();
  const filtered = categories
    .map((cat) => ({
      ...cat,
      items: cat.items.filter(
        (item) => !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q)
      ),
    }))
    .filter((cat) => cat.items.length > 0);

  const total = categories.reduce((s, c) => s + c.items.length, 0);

  return (
    <DashboardLayout title="FAQ">
      <Stack spacing={6} pb={8}>

        {/* Hero search */}
        <Box
          bg={bg} border="1px solid" borderColor={border}
          borderRadius="2xl" p={{ base: 6, md: 8 }} textAlign="center"
        >
          <Text fontSize="xl" fontWeight="700" color={textPri} mb={1}>
            How can we help?
          </Text>
          <Text fontSize="sm" color={textSec} mb={5}>
            Browse {total} answers across {categories.length} categories
          </Text>
          <InputGroup maxW="480px" mx="auto" size="md">
            <InputLeftElement pointerEvents="none">
              <Icon as={FiSearch} color={textSec} />
            </InputLeftElement>
            <Input
              placeholder="Search questions…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              bg={inputBg} border="1px solid" borderColor={border}
              borderRadius="xl" fontSize="sm"
              _focus={{ borderColor: "teal.400", boxShadow: "0 0 0 3px rgba(20,184,166,0.12)" }}
            />
          </InputGroup>
        </Box>

        {/* Category pills */}
        {!q && (
          <Flex gap={3} flexWrap="wrap">
            {categories.map((cat) => (
              <Flex
                key={cat.label}
                align="center" gap={2}
                px={4} py={2}
                bg={bg} border="1px solid" borderColor={border}
                borderRadius="full" cursor="pointer"
                transition="all 0.15s"
                _hover={{ borderColor: "teal.400", boxShadow: "0 4px 12px rgba(0,0,0,0.06)" }}
              >
                <Box w="8px" h="8px" borderRadius="full" bg={cat.color} />
                <Text fontSize="sm" fontWeight="500" color={textPri}>{cat.label}</Text>
                <Badge colorScheme="gray" borderRadius="full" fontSize="10px">{cat.items.length}</Badge>
              </Flex>
            ))}
          </Flex>
        )}

        {/* Accordion per category */}
        {filtered.length === 0 ? (
          <Box bg={bg} border="1px solid" borderColor={border} borderRadius="2xl" p={10} textAlign="center">
            <Text fontSize="sm" color={textSec}>No results for &ldquo;{search}&rdquo;</Text>
          </Box>
        ) : (
          <Grid templateColumns={{ base: "1fr", xl: "repeat(2, 1fr)" }} gap={5} alignItems="start">
            {filtered.map((cat) => (
              <Box
                key={cat.label}
                bg={bg} border="1px solid" borderColor={border}
                borderRadius="2xl" overflow="hidden"
              >
                {/* Category header */}
                <Flex align="center" gap={3} px={6} py={4} borderBottom="1px solid" borderBottomColor={border}>
                  <Box w="10px" h="10px" borderRadius="3px" bg={cat.color} flexShrink={0} />
                  <Text fontWeight="700" fontSize="sm" color={textPri}>{cat.label}</Text>
                  <Badge colorScheme="gray" borderRadius="full" fontSize="10px" ml="auto">
                    {cat.items.length}
                  </Badge>
                </Flex>

                <Accordion allowToggle>
                  {cat.items.map(({ q: question, a: answer }, i) => (
                    <AccordionItem
                      key={i}
                      border="none"
                      borderBottom="1px solid" borderBottomColor={border}
                      _last={{ borderBottom: "none" }}
                    >
                      <AccordionButton
                        px={6} py={4}
                        _hover={{ bg: rowHover }}
                        transition="background 0.15s"
                      >
                        <Text flex="1" textAlign="left" fontSize="sm" fontWeight="600" color={textPri} pr={3}>
                          {question}
                        </Text>
                        <AccordionIcon color={textSec} flexShrink={0} />
                      </AccordionButton>
                      <AccordionPanel px={6} pb={5} pt={0}>
                        <Text fontSize="sm" color={textSec} lineHeight="1.75">{answer}</Text>
                      </AccordionPanel>
                    </AccordionItem>
                  ))}
                </Accordion>
              </Box>
            ))}
          </Grid>
        )}

      </Stack>
    </DashboardLayout>
  );
};

export default FAQ;
