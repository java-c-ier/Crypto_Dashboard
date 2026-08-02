import {
  Box, Flex, Grid, Icon, Stack, Table, Tbody,
  Td, Text, Th, Thead, Tr, useColorMode, useColorModeValue,
} from "@chakra-ui/react";
import { FiArrowDownRight, FiArrowUpRight, FiTrendingUp } from "react-icons/fi";
import { MdOutlineAccountBalanceWallet, MdOutlineShowChart } from "react-icons/md";
import { RiCoinLine } from "react-icons/ri";
import ReactApexChart from "react-apexcharts";
import DashboardLayout from "../../components/DashboardLayout";

const holdings = [
  { name: "Bitcoin",   symbol: "BTC", color: "#F59E0B", bg: "rgba(245,158,11,0.12)",  amount: "0.8412",   avgBuy: 38200, current: 43250, allocation: 58 },
  { name: "Ethereum",  symbol: "ETH", color: "#3B82F6", bg: "rgba(59,130,246,0.12)",  amount: "4.20",     avgBuy: 2100,  current: 2284,  allocation: 24 },
  { name: "Solana",    symbol: "SOL", color: "#14B8A6", bg: "rgba(20,184,166,0.12)",  amount: "42.5",     avgBuy: 95,    current: 104,   allocation: 12 },
  { name: "Avalanche", symbol: "AVAX",color: "#F43F5E", bg: "rgba(244,63,94,0.10)",   amount: "18.0",     avgBuy: 31,    current: 28.4,  allocation: 4  },
  { name: "Chainlink", symbol: "LINK",color: "#3B82F6", bg: "rgba(59,130,246,0.10)",  amount: "52.0",     avgBuy: 12,    current: 14.2,  allocation: 2  },
];

const metricCards = [
  { label: "Total Value",     value: "₹1,12,312", change: "+4.32%", pos: true,  icon: MdOutlineAccountBalanceWallet, iconBg: "rgba(59,130,246,0.12)",   iconColor: "blue.500"  },
  { label: "Today's P&L",    value: "+₹3,412",   change: "+3.13%", pos: true,  icon: FiTrendingUp,                  iconBg: "rgba(34,197,94,0.12)",    iconColor: "green.500" },
  { label: "Total Invested",  value: "₹87,420",   change: "",       pos: true,  icon: RiCoinLine,                    iconBg: "rgba(20,184,166,0.12)",   iconColor: "teal.500"  },
  { label: "Total ROI",       value: "+28.5%",    change: "+₹24,892",pos: true, icon: MdOutlineShowChart,            iconBg: "rgba(245,158,11,0.12)",   iconColor: "amber.500" },
];

const PnlBadge = ({ val }) => {
  const pos = val >= 0;
  return (
    <Flex align="center" gap={0.5}>
      <Icon as={pos ? FiArrowUpRight : FiArrowDownRight} fontSize="12px" color={pos ? "green.500" : "red.500"} />
      <Text fontSize="sm" fontWeight="600" color={pos ? "green.500" : "red.500"}>
        {pos ? "+" : ""}{val.toFixed(2)}%
      </Text>
    </Flex>
  );
};

const AllocationChart = ({ isDark }) => {
  const series = holdings.map((h) => h.allocation);
  const labels = holdings.map((h) => h.name);
  const colors = holdings.map((h) => h.color);

  const options = {
    chart: { type: "donut", background: "transparent", toolbar: { show: false } },
    labels,
    colors,
    legend: { show: false },
    dataLabels: { enabled: false },
    plotOptions: {
      pie: {
        donut: {
          size: "72%",
          labels: {
            show: true,
            total: {
              show: true,
              label: "Portfolio",
              fontSize: "11px",
              fontFamily: "Outfit, sans-serif",
              fontWeight: "500",
              color: isDark ? "#9CA3AF" : "#6B7280",
              formatter: () => "₹1,12,312",
            },
            value: {
              fontSize: "18px",
              fontFamily: "Outfit, sans-serif",
              fontWeight: "700",
              color: isDark ? "#FFFFFF" : "#111827",
            },
          },
        },
      },
    },
    stroke: { width: 2, colors: [isDark ? "#1F2937" : "#FFFFFF"] },
    tooltip: {
      theme: isDark ? "dark" : "light",
      y: { formatter: (v) => `${v}%` },
    },
  };

  return (
    <ReactApexChart options={options} series={series} type="donut" height={220} />
  );
};

const Portfolio = () => {
  const { colorMode } = useColorMode();
  const isDark = colorMode === "dark";

  const bg         = useColorModeValue("white", "gray.800");
  const border     = useColorModeValue("gray.200", "gray.700");
  const textPri    = useColorModeValue("gray.900", "white");
  const textSec    = useColorModeValue("gray.500", "gray.400");
  const theadBg    = useColorModeValue("gray.50", "gray.900");
  const rowHover   = useColorModeValue("gray.50", "rgba(255,255,255,0.03)");
  const badgeBgPos = useColorModeValue("green.50", "rgba(34,197,94,0.1)");
  const badgeBgNeg = useColorModeValue("red.50", "rgba(244,63,94,0.1)");
  const barTrackBg = useColorModeValue("gray.100", "gray.700");

  return (
    <DashboardLayout title="Portfolio">
      <Stack spacing={5} pb={6}>

        {/* Metric cards */}
        <Grid templateColumns={{ base: "1fr", sm: "repeat(2,1fr)", xl: "repeat(4,1fr)" }} gap={4}>
          {metricCards.map(({ label, value, change, pos, icon, iconBg, iconColor }) => (
            <Box
              key={label}
              bg={bg} border="1px solid" borderColor={border}
              borderRadius="2xl" p={5}
              transition="all 0.2s"
              _hover={{ boxShadow: "0 8px 24px rgba(0,0,0,0.08)", transform: "translateY(-2px)" }}
            >
              <Flex justify="space-between" align="flex-start">
                <Box>
                  <Text fontSize="xs" fontWeight="500" color={textSec} mb={1} textTransform="uppercase" letterSpacing="0.08em">{label}</Text>
                  <Text fontSize="2xl" fontWeight="700" color={textPri} lineHeight="1.2">{value}</Text>
                </Box>
                <Flex w="44px" h="44px" borderRadius="12px" bg={iconBg} align="center" justify="center" flexShrink={0}>
                  <Icon as={icon} fontSize="22px" color={iconColor} />
                </Flex>
              </Flex>
              {change && (
                <Flex align="center" gap={1.5} mt={3}>
                  <Flex
                    align="center" gap={0.5} px={1.5} py={0.5} borderRadius="md"
                    bg={pos ? badgeBgPos : badgeBgNeg}
                  >
                    <Icon as={pos ? FiArrowUpRight : FiArrowDownRight} fontSize="12px" color={pos ? "green.600" : "red.500"} />
                    <Text fontSize="12px" fontWeight="600" color={pos ? "green.600" : "red.500"}>{change}</Text>
                  </Flex>
                </Flex>
              )}
            </Box>
          ))}
        </Grid>

        {/* Holdings table + Allocation chart */}
        <Grid templateColumns={{ base: "1fr", xl: "7fr 5fr" }} gap={5} alignItems="start">

          {/* Holdings table */}
          <Box bg={bg} border="1px solid" borderColor={border} borderRadius="2xl" overflow="hidden">
            <Flex justify="space-between" align="center" px={6} py={4} borderBottom="1px solid" borderBottomColor={border}>
              <Box>
                <Text fontWeight="700" fontSize="md" color={textPri}>My Holdings</Text>
                <Text fontSize="xs" color={textSec} mt={0.5}>{holdings.length} assets</Text>
              </Box>
            </Flex>
            <Box overflowX="auto">
              <Table variant="unstyled" size="sm">
                <Thead bg={theadBg}>
                  <Tr>
                    {["Asset", "Holdings", "Avg Buy", "Current", "P&L", "24h", "Allocation"].map((h) => (
                      <Th
                        key={h} px={5} py={3}
                        fontSize="11px" fontWeight="600" color={textSec}
                        textTransform="uppercase" letterSpacing="0.07em"
                        borderBottom="1px solid" borderBottomColor={border}
                        whiteSpace="nowrap"
                      >
                        {h}
                      </Th>
                    ))}
                  </Tr>
                </Thead>
                <Tbody>
                  {holdings.map((h) => {
                    const pnlPct = ((h.current - h.avgBuy) / h.avgBuy) * 100;
                    const pnlVal = (h.current - h.avgBuy) * parseFloat(h.amount);
                    const pos24h = [2.18, -1.05, 3.42, 1.89, -0.78][holdings.indexOf(h)];
                    return (
                      <Tr key={h.symbol} _hover={{ bg: rowHover }} transition="background 0.15s">
                        <Td px={5} py={4} borderBottom="1px solid" borderBottomColor={border}>
                          <Flex align="center" gap={3}>
                            <Flex w="34px" h="34px" borderRadius="10px" bg={h.bg} align="center" justify="center" flexShrink={0}>
                              <Text fontSize="11px" fontWeight="800" color={h.color}>{h.symbol.slice(0,2)}</Text>
                            </Flex>
                            <Stack spacing={0}>
                              <Text fontSize="sm" fontWeight="600" color={textPri}>{h.name}</Text>
                              <Text fontSize="11px" color={textSec}>{h.symbol}</Text>
                            </Stack>
                          </Flex>
                        </Td>
                        <Td px={5} py={4} borderBottom="1px solid" borderBottomColor={border}>
                          <Text fontSize="sm" fontWeight="600" color={textPri}>{h.amount} {h.symbol}</Text>
                        </Td>
                        <Td px={5} py={4} borderBottom="1px solid" borderBottomColor={border}>
                          <Text fontSize="sm" color={textSec}>${h.avgBuy.toLocaleString()}</Text>
                        </Td>
                        <Td px={5} py={4} borderBottom="1px solid" borderBottomColor={border}>
                          <Text fontSize="sm" fontWeight="600" color={textPri}>${h.current.toLocaleString()}</Text>
                        </Td>
                        <Td px={5} py={4} borderBottom="1px solid" borderBottomColor={border}>
                          <Stack spacing={0}>
                            <Text fontSize="sm" fontWeight="600" color={pnlPct >= 0 ? "green.500" : "red.500"}>
                              {pnlPct >= 0 ? "+" : ""}{pnlPct.toFixed(2)}%
                            </Text>
                            <Text fontSize="11px" color={textSec}>
                              {pnlVal >= 0 ? "+" : ""}${Math.abs(pnlVal).toFixed(0)}
                            </Text>
                          </Stack>
                        </Td>
                        <Td px={5} py={4} borderBottom="1px solid" borderBottomColor={border}>
                          <PnlBadge val={pos24h} />
                        </Td>
                        <Td px={5} py={4} borderBottom="1px solid" borderBottomColor={border}>
                          <Flex align="center" gap={2}>
                            <Box flex="1" h="4px" bg={barTrackBg} borderRadius="full" maxW="60px">
                              <Box h="4px" w={`${h.allocation}%`} bg={h.color} borderRadius="full" />
                            </Box>
                            <Text fontSize="12px" fontWeight="600" color={textSec}>{h.allocation}%</Text>
                          </Flex>
                        </Td>
                      </Tr>
                    );
                  })}
                </Tbody>
              </Table>
            </Box>
          </Box>

          {/* Allocation donut */}
          <Box bg={bg} border="1px solid" borderColor={border} borderRadius="2xl" p={5}>
            <Text fontSize="xs" fontWeight="500" color={textSec} textTransform="uppercase" letterSpacing="0.08em" mb={2}>
              Allocation
            </Text>
            <AllocationChart isDark={isDark} />
            <Stack spacing={3} mt={2}>
              {holdings.map((h) => (
                <Flex key={h.symbol} justify="space-between" align="center">
                  <Flex align="center" gap={2.5}>
                    <Box w="10px" h="10px" borderRadius="3px" bg={h.color} flexShrink={0} />
                    <Text fontSize="13px" fontWeight="600" color={textPri}>{h.name}</Text>
                  </Flex>
                  <Flex align="center" gap={3}>
                    <Text fontSize="12px" color={textSec}>{h.allocation}%</Text>
                    <Text fontSize="13px" fontWeight="600" color={textPri}>{h.amount} {h.symbol}</Text>
                  </Flex>
                </Flex>
              ))}
            </Stack>
          </Box>
        </Grid>

        {/* PnL history bar chart */}
        <PnlHistoryChart isDark={isDark} bg={bg} border={border} textPri={textPri} textSec={textSec} />

      </Stack>
    </DashboardLayout>
  );
};

const PnlHistoryChart = ({ isDark, bg, border, textPri, textSec }) => {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"];
  const values = [1240, -820, 3100, 1850, -430, 5200, 3800, 2400];

  const options = {
    chart: { type: "bar", toolbar: { show: false }, background: "transparent" },
    plotOptions: {
      bar: {
        borderRadius: 5,
        columnWidth: "55%",
        colors: {
          ranges: [{ from: -10000, to: 0, color: "#F43F5E" }],
        },
      },
    },
    colors: ["#14B8A6"],
    dataLabels: { enabled: false },
    xaxis: {
      categories: months,
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: { style: { colors: isDark ? "#9CA3AF" : "#6B7280", fontSize: "12px", fontFamily: "Outfit, sans-serif" } },
    },
    yaxis: {
      labels: {
        style: { colors: isDark ? "#9CA3AF" : "#6B7280", fontSize: "11px", fontFamily: "Outfit, sans-serif" },
        formatter: (v) => `$${v >= 0 ? "+" : ""}${v}`,
      },
    },
    grid: { borderColor: isDark ? "#374151" : "#F3F4F6", strokeDashArray: 4 },
    tooltip: {
      theme: isDark ? "dark" : "light",
      y: { formatter: (v) => `${v >= 0 ? "+" : ""}$${v}` },
    },
  };

  return (
    <Box bg={bg} border="1px solid" borderColor={border} borderRadius="2xl" p={5}>
      <Text fontSize="xs" fontWeight="500" color={textSec} textTransform="uppercase" letterSpacing="0.08em" mb={1}>
        Monthly P&L
      </Text>
      <Text fontSize="lg" fontWeight="700" color={textPri} mb={4}>2024 Performance</Text>
      <Box mx={-2}>
        <ReactApexChart options={options} series={[{ name: "P&L", data: values }]} type="bar" height={200} />
      </Box>
    </Box>
  );
};

export default Portfolio;
