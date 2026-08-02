import { Box, Flex, HStack, Text, useColorMode, useColorModeValue } from "@chakra-ui/react";
import { useMemo, useState } from "react";
import ReactApexChart from "react-apexcharts";

const ranges = ["1D", "1W", "1M", "3M", "1Y"];

const generateData = (range) => {
  const points = { "1D": 24, "1W": 7, "1M": 30, "3M": 90, "1Y": 52 }[range] || 30;
  const base = 42000;
  let val = base;
  return Array.from({ length: points }, (_, i) => {
    val += (Math.random() - 0.48) * 600;
    return [Date.now() - (points - i) * (range === "1D" ? 3600000 : 86400000), Math.max(38000, +val.toFixed(0))];
  });
};

const PriceChart = () => {
  const [range, setRange] = useState("1M");
  const { colorMode } = useColorMode();
  const isDark = colorMode === "dark";

  const bg     = useColorModeValue("white", "gray.800");
  const border = useColorModeValue("gray.200", "gray.700");
  const textPri = useColorModeValue("gray.900", "white");
  const textSec = useColorModeValue("gray.500", "gray.400");
  const rangeBg = useColorModeValue("gray.100", "gray.700");
  const rangeActiveBg = useColorModeValue("white", "gray.600");

  const data = useMemo(() => generateData(range), [range]);
  const firstVal = data[0]?.[1] ?? 0;
  const lastVal  = data[data.length - 1]?.[1] ?? 0;
  const pct = (((lastVal - firstVal) / firstVal) * 100).toFixed(2);
  const positive = lastVal >= firstVal;

  const options = {
    chart: {
      type: "area",
      toolbar: { show: false },
      zoom: { enabled: false },
      background: "transparent",
      sparkline: { enabled: false },
      animations: { enabled: true, easing: "easeinout", speed: 600 },
    },
    dataLabels: { enabled: false },
    stroke: { curve: "smooth", width: 2.5 },
    colors: [positive ? "#14B8A6" : "#F43F5E"],
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: positive ? 0.2 : 0.15,
        opacityTo: 0.0,
        stops: [0, 100],
      },
    },
    xaxis: {
      type: "datetime",
      labels: {
        style: { colors: isDark ? "#9CA3AF" : "#6B7280", fontSize: "11px", fontFamily: "Outfit, sans-serif" },
      },
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: {
      labels: {
        style: { colors: isDark ? "#9CA3AF" : "#6B7280", fontSize: "11px", fontFamily: "Outfit, sans-serif" },
        formatter: (v) => `$${(v / 1000).toFixed(1)}k`,
      },
    },
    grid: {
      borderColor: isDark ? "#374151" : "#F3F4F6",
      strokeDashArray: 4,
      yaxis: { lines: { show: true } },
      xaxis: { lines: { show: false } },
    },
    tooltip: {
      theme: isDark ? "dark" : "light",
      x: { format: "MMM dd HH:mm" },
      y: { formatter: (v) => `$${v.toLocaleString()}` },
    },
  };

  const series = [{ name: "BTC/USD", data }];

  return (
    <Box
      bg={bg}
      border="1px solid"
      borderColor={border}
      borderRadius="2xl"
      p={5}
      h="full"
    >
      {/* Header */}
      <Flex justify="space-between" align="flex-start" mb={4} flexWrap="wrap" gap={3}>
        <Box>
          <Text fontSize="xs" fontWeight="500" color={textSec} textTransform="uppercase" letterSpacing="0.08em" mb={1}>
            BTC / USD Price
          </Text>
          <Flex align="baseline" gap={2}>
            <Text fontSize="2xl" fontWeight="700" color={textPri}>${lastVal.toLocaleString()}</Text>
            <Text fontSize="sm" fontWeight="600" color={positive ? "green.500" : "red.500"}>
              {positive ? "+" : ""}{pct}%
            </Text>
          </Flex>
        </Box>

        {/* Range selector */}
        <HStack
          spacing={0}
          bg={rangeBg}
          borderRadius="xl"
          p="3px"
        >
          {ranges.map((r) => (
            <Box
              key={r}
              px={3} py={1.5}
              borderRadius="lg"
              cursor="pointer"
              fontSize="12px"
              fontWeight={range === r ? "600" : "500"}
              color={range === r ? textPri : textSec}
              bg={range === r ? rangeActiveBg : "transparent"}
              boxShadow={range === r ? "0 1px 4px rgba(0,0,0,0.08)" : "none"}
              onClick={() => setRange(r)}
              transition="all 0.15s"
              userSelect="none"
            >
              {r}
            </Box>
          ))}
        </HStack>
      </Flex>

      {/* Chart */}
      <Box mx={-2}>
        <ReactApexChart
          options={options}
          series={series}
          type="area"
          height={200}
        />
      </Box>
    </Box>
  );
};

export default PriceChart;
