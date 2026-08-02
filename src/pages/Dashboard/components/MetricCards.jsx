import { Box, Flex, Grid, Icon, Text, useColorModeValue } from "@chakra-ui/react";
import { FiArrowDownRight, FiArrowUpRight, FiTrendingUp } from "react-icons/fi";
import { BiBitcoin } from "react-icons/bi";
import { MdOutlineAccountBalanceWallet } from "react-icons/md";
import { RiCoinLine } from "react-icons/ri";

const cards = [
  {
    label: "Portfolio Value",
    value: "₹1,12,312",
    change: "+4.32%",
    positive: true,
    icon: MdOutlineAccountBalanceWallet,
    iconBg: "rgba(59,130,246,0.12)",
    iconColor: "blue.500",
    sub: "vs last week",
  },
  {
    label: "BTC Price",
    value: "$43,250",
    change: "+2.18%",
    positive: true,
    icon: BiBitcoin,
    iconBg: "rgba(245,158,11,0.12)",
    iconColor: "amber.500",
    sub: "24h change",
  },
  {
    label: "24h P&L",
    value: "+₹3,412",
    change: "-0.54%",
    positive: false,
    icon: FiTrendingUp,
    iconBg: "rgba(20,184,166,0.12)",
    iconColor: "teal.500",
    sub: "today",
  },
  {
    label: "BTC Holdings",
    value: "0.8412 BTC",
    change: "+0.002 BTC",
    positive: true,
    icon: RiCoinLine,
    iconBg: "rgba(34,197,94,0.12)",
    iconColor: "green.500",
    sub: "vs yesterday",
  },
];

const MetricCard = ({ label, value, change, positive, icon, iconBg, iconColor, sub }) => {
  const bg      = useColorModeValue("white", "gray.800");
  const border  = useColorModeValue("gray.200", "gray.700");
  const textPri = useColorModeValue("gray.900", "white");
  const textSec = useColorModeValue("gray.500", "gray.400");
  const badgeBgPos = useColorModeValue("green.50", "rgba(34,197,94,0.1)");
  const badgeBgNeg = useColorModeValue("red.50", "rgba(244,63,94,0.1)");
  const badgeBg = positive ? badgeBgPos : badgeBgNeg;
  const badgeColor = positive ? "green.600" : "red.500";

  return (
    <Box
      bg={bg}
      border="1px solid"
      borderColor={border}
      borderRadius="2xl"
      p={5}
      transition="all 0.2s"
      _hover={{ boxShadow: "0 8px 24px rgba(0,0,0,0.08)", transform: "translateY(-2px)" }}
    >
      <Flex justify="space-between" align="flex-start">
        <Box>
          <Text fontSize="xs" fontWeight="500" color={textSec} mb={1} textTransform="uppercase" letterSpacing="0.08em">
            {label}
          </Text>
          <Text fontSize="2xl" fontWeight="700" color={textPri} lineHeight="1.2">
            {value}
          </Text>
        </Box>
        <Flex
          w="44px" h="44px"
          borderRadius="12px"
          bg={iconBg}
          align="center" justify="center"
          flexShrink={0}
        >
          <Icon as={icon} fontSize="22px" color={iconColor} />
        </Flex>
      </Flex>

      <Flex align="center" gap={1.5} mt={3}>
        <Flex
          align="center" gap={0.5}
          px={1.5} py={0.5}
          borderRadius="md"
          bg={badgeBg}
        >
          <Icon
            as={positive ? FiArrowUpRight : FiArrowDownRight}
            fontSize="12px"
            color={badgeColor}
          />
          <Text fontSize="12px" fontWeight="600" color={badgeColor}>{change}</Text>
        </Flex>
        <Text fontSize="12px" color={textSec}>{sub}</Text>
      </Flex>
    </Box>
  );
};

const MetricCards = () => (
  <Grid
    templateColumns={{ base: "1fr", sm: "repeat(2, 1fr)", xl: "repeat(4, 1fr)" }}
    gap={4}
  >
    {cards.map((c) => (
      <MetricCard key={c.label} {...c} />
    ))}
  </Grid>
);

export default MetricCards;
