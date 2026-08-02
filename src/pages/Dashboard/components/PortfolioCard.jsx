import { Box, Divider, Flex, Text, useColorMode, useColorModeValue } from "@chakra-ui/react";
import ReactApexChart from "react-apexcharts";

const holdings = [
  { name: "Bitcoin",  symbol: "BTC", pct: 58, value: "₹65,141", color: "#F59E0B" },
  { name: "Ethereum", symbol: "ETH", pct: 24, value: "₹26,955", color: "#3B82F6" },
  { name: "Solana",   symbol: "SOL", pct: 12, value: "₹13,477", color: "#14B8A6" },
  { name: "Others",   symbol: "—",   pct: 6,  value: "₹6,739",  color: "#22C55E" },
];

const PortfolioCard = () => {
  const { colorMode } = useColorMode();
  const isDark = colorMode === "dark";

  const bg      = useColorModeValue("white", "gray.800");
  const border  = useColorModeValue("gray.200", "gray.700");
  const textPri = useColorModeValue("gray.900", "white");
  const textSec = useColorModeValue("gray.500", "gray.400");
  const divider = useColorModeValue("gray.100", "gray.700");

  const pct = 75.55;

  const options = {
    chart: {
      type: "radialBar",
      toolbar: { show: false },
      background: "transparent",
      sparkline: { enabled: false },
      animations: { enabled: true, easing: "easeinout", speed: 900 },
    },
    plotOptions: {
      radialBar: {
        offsetY: 10,
        startAngle: -130,
        endAngle: 130,
        hollow: {
          margin: 0,
          size: "70%",
          background: "transparent",
        },
        track: {
          background: isDark ? "#374151" : "#E5E7EB",
          strokeWidth: "100%",
          margin: 0,
          dropShadow: { enabled: false },
        },
        dataLabels: {
          show: true,
          name: {
            show: true,
            offsetY: 28,
            fontSize: "12px",
            fontFamily: "Outfit, sans-serif",
            fontWeight: "500",
            color: isDark ? "#9CA3AF" : "#6B7280",
          },
          value: {
            show: true,
            offsetY: -8,
            fontSize: "32px",
            fontWeight: "700",
            fontFamily: "Outfit, sans-serif",
            color: isDark ? "#FFFFFF" : "#111827",
            formatter: (v) => `${v}%`,
          },
        },
      },
    },
    fill: {
      type: "gradient",
      gradient: {
        shade: "light",
        type: "horizontal",
        shadeIntensity: 0.15,
        gradientToColors: ["#0D9488"],
        inverseColors: false,
        opacityFrom: 1,
        opacityTo: 1,
        stops: [0, 100],
      },
    },
    colors: ["#14B8A6"],
    labels: ["Utilised"],
    stroke: { lineCap: "round", width: 2 },
  };

  return (
    <Box
      bg={bg}
      border="1px solid"
      borderColor={border}
      borderRadius="2xl"
      p={5}
      h="full"
    >
      <Text fontSize="xs" fontWeight="500" color={textSec} textTransform="uppercase" letterSpacing="0.08em" mb={2}>
        Portfolio Allocation
      </Text>

      {/* Gauge */}
      <Box mx="auto" maxW="240px">
        <ReactApexChart
          options={options}
          series={[pct]}
          type="radialBar"
          height={220}
        />
      </Box>

      <Text textAlign="center" fontSize="sm" color={textSec} mt={-4} mb={4}>
        Total:{" "}
        <Text as="span" fontWeight="700" color={textPri}>₹1,12,312</Text>
      </Text>

      <Divider borderColor={divider} mb={4} />

      {/* Breakdown */}
      <Flex direction="column" gap={3}>
        {holdings.map((h) => (
          <Flex key={h.symbol} justify="space-between" align="center">
            <Flex align="center" gap={2.5}>
              <Box w="10px" h="10px" borderRadius="3px" bg={h.color} flexShrink={0} />
              <Box>
                <Text fontSize="13px" fontWeight="600" color={textPri} lineHeight="1.2">{h.name}</Text>
                <Text fontSize="11px" color={textSec}>{h.symbol}</Text>
              </Box>
            </Flex>
            <Flex align="center" gap={3}>
              <Text fontSize="12px" fontWeight="500" color={textSec}>{h.pct}%</Text>
              <Text fontSize="13px" fontWeight="600" color={textPri}>{h.value}</Text>
            </Flex>
          </Flex>
        ))}
      </Flex>
    </Box>
  );
};

export default PortfolioCard;
