import { Box, Flex, HStack, Text, useColorMode, useColorModeValue } from "@chakra-ui/react";
import { useMemo, useState } from "react";
import ReactApexChart from "react-apexcharts";

const coins = ["BTC", "ETH", "SOL"];
const coinColors = { BTC: "#F59E0B", ETH: "#3B82F6", SOL: "#14B8A6" };

const genVolumes = (coin) => {
  const bases = { BTC: 28, ETH: 14, SOL: 3 };
  const base = bases[coin] ?? 5;
  return Array.from({ length: 14 }, () => +(base + (Math.random() - 0.4) * base * 0.5).toFixed(2));
};

const labels = Array.from({ length: 14 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() - (13 - i));
  return `${d.getDate()} ${d.toLocaleString("default", { month: "short" })}`;
});

const VolumeChart = () => {
  const [active, setActive] = useState("BTC");
  const { colorMode } = useColorMode();
  const isDark = colorMode === "dark";

  const bg      = useColorModeValue("white", "gray.800");
  const border  = useColorModeValue("gray.200", "gray.700");
  const textPri = useColorModeValue("gray.900", "white");
  const textSec = useColorModeValue("gray.500", "gray.400");
  const chipBg  = useColorModeValue("gray.100", "gray.700");
  const chipActive = useColorModeValue("white", "gray.600");

  const volumes = useMemo(() => genVolumes(active), [active]);

  const options = {
    chart: {
      type: "bar",
      toolbar: { show: false },
      background: "transparent",
      animations: { enabled: true, easing: "easeinout", speed: 500 },
    },
    plotOptions: {
      bar: {
        borderRadius: 5,
        columnWidth: "55%",
        distributed: false,
      },
    },
    dataLabels: { enabled: false },
    colors: [coinColors[active]],
    xaxis: {
      categories: labels,
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: {
        rotate: -30,
        style: { colors: isDark ? "#9CA3AF" : "#6B7280", fontSize: "10px", fontFamily: "Outfit, sans-serif" },
      },
    },
    yaxis: {
      labels: {
        style: { colors: isDark ? "#9CA3AF" : "#6B7280", fontSize: "11px", fontFamily: "Outfit, sans-serif" },
        formatter: (v) => `$${v}B`,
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
      y: { formatter: (v) => `$${v}B` },
    },
    fill: {
      type: "gradient",
      gradient: {
        shade: "light",
        type: "vertical",
        shadeIntensity: 0.3,
        opacityFrom: 0.95,
        opacityTo: 0.7,
        stops: [0, 100],
      },
    },
  };

  const series = [{ name: `${active} Volume`, data: volumes }];

  return (
    <Box bg={bg} border="1px solid" borderColor={border} borderRadius="2xl" p={5}>
      <Flex justify="space-between" align="center" mb={4} flexWrap="wrap" gap={3}>
        <Box>
          <Text fontSize="xs" fontWeight="500" color={textSec} textTransform="uppercase" letterSpacing="0.08em" mb={1}>
            Trading Volume
          </Text>
          <Text fontSize="lg" fontWeight="700" color={textPri}>Last 14 Days</Text>
        </Box>
        <HStack spacing={0} bg={chipBg} borderRadius="xl" p="3px">
          {coins.map((c) => (
            <Box
              key={c}
              px={3} py={1.5}
              borderRadius="lg"
              cursor="pointer"
              fontSize="12px"
              fontWeight={active === c ? "600" : "500"}
              color={active === c ? coinColors[c] : textSec}
              bg={active === c ? chipActive : "transparent"}
              boxShadow={active === c ? "0 1px 4px rgba(0,0,0,0.08)" : "none"}
              onClick={() => setActive(c)}
              transition="all 0.15s"
              userSelect="none"
            >
              {c}
            </Box>
          ))}
        </HStack>
      </Flex>
      <Box mx={-2}>
        <ReactApexChart options={options} series={series} type="bar" height={180} />
      </Box>
    </Box>
  );
};

export default VolumeChart;
