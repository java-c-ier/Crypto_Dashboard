import {
  Box, Flex, Grid, HStack, Stack, Text, useColorMode, useColorModeValue,
} from "@chakra-ui/react";
import { useMemo, useState } from "react";
import ReactApexChart from "react-apexcharts";
import DashboardLayout from "../../components/DashboardLayout";

const genSeries = (base, volatility, count) => {
  let val = base;
  return Array.from({ length: count }, () => {
    val += (Math.random() - 0.48) * volatility;
    return +Math.max(base * 0.6, val).toFixed(2);
  });
};

const dateLabels = (count) =>
  Array.from({ length: count }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (count - 1 - i));
    return `${d.getDate()} ${d.toLocaleString("default", { month: "short" })}`;
  });

const statCards = [
  { label: "Avg Daily Volume",  value: "$4.1B",   change: "+12.4%", pos: true  },
  { label: "Highest 1D Return", value: "+18.3%",  change: "Solana", pos: true  },
  { label: "Portfolio Beta",    value: "1.24",    change: "vs BTC", pos: null  },
  { label: "Sharpe Ratio",      value: "2.18",    change: "Annualised", pos: null },
];

const Analytics = () => {
  const { colorMode } = useColorMode();
  const isDark = colorMode === "dark";
  const [perfRange, setPerfRange] = useState("1M");

  const bg      = useColorModeValue("white", "gray.800");
  const border  = useColorModeValue("gray.200", "gray.700");
  const textPri = useColorModeValue("gray.900", "white");
  const textSec = useColorModeValue("gray.500", "gray.400");
  const chipBg  = useColorModeValue("gray.100", "gray.700");
  const chipActiveBg = useColorModeValue("white", "gray.600");

  const rangePts = { "1W": 7, "1M": 30, "3M": 90 };
  const pts = rangePts[perfRange] ?? 30;

  const btcData  = useMemo(() => genSeries(43000, 800, pts),  [pts]);
  const ethData  = useMemo(() => genSeries(2280, 120, pts),   [pts]);
  const solData  = useMemo(() => genSeries(104, 8, pts),      [pts]);
  const labels   = useMemo(() => dateLabels(pts),             [pts]);

  const volumeData = useMemo(
    () => Array.from({ length: 30 }, () => +(20 + Math.random() * 20).toFixed(1)),
    []
  );
  const volLabels = useMemo(() => dateLabels(30), []);

  const lineOpts = {
    chart: { type: "line", toolbar: { show: false }, background: "transparent",
      animations: { enabled: true, easing: "easeinout", speed: 600 } },
    stroke: { width: [2, 2, 2], curve: "smooth" },
    colors: ["#F59E0B", "#3B82F6", "#14B8A6"],
    dataLabels: { enabled: false },
    legend: {
      position: "top", horizontalAlign: "right",
      labels: { colors: isDark ? "#9CA3AF" : "#6B7280" },
      markers: { width: 10, height: 10, radius: 5 },
      fontFamily: "Outfit, sans-serif", fontSize: "12px",
    },
    xaxis: {
      categories: labels,
      axisBorder: { show: false }, axisTicks: { show: false },
      labels: {
        rotate: -30,
        style: { colors: isDark ? "#9CA3AF" : "#6B7280", fontSize: "10px", fontFamily: "Outfit, sans-serif" },
        formatter: (v, i) => (i % Math.ceil(pts / 7) === 0 ? v : ""),
      },
    },
    yaxis: [
      { labels: { style: { colors: isDark ? "#9CA3AF" : "#6B7280", fontSize: "11px", fontFamily: "Outfit, sans-serif" }, formatter: (v) => `$${(v/1000).toFixed(0)}k` }, seriesName: "BTC" },
      { opposite: true, show: false, seriesName: "ETH" },
      { opposite: true, show: false, seriesName: "SOL" },
    ],
    grid: { borderColor: isDark ? "#374151" : "#F3F4F6", strokeDashArray: 4 },
    tooltip: {
      theme: isDark ? "dark" : "light",
      shared: true, intersect: false,
      y: [
        { formatter: (v) => `$${v.toLocaleString()}` },
        { formatter: (v) => `$${v.toLocaleString()}` },
        { formatter: (v) => `$${v.toLocaleString()}` },
      ],
    },
  };

  const barOpts = {
    chart: { type: "bar", toolbar: { show: false }, background: "transparent" },
    plotOptions: { bar: { borderRadius: 4, columnWidth: "60%" } },
    colors: ["#14B8A6"],
    dataLabels: { enabled: false },
    xaxis: {
      categories: volLabels,
      axisBorder: { show: false }, axisTicks: { show: false },
      labels: {
        rotate: -30,
        style: { colors: isDark ? "#9CA3AF" : "#6B7280", fontSize: "10px", fontFamily: "Outfit, sans-serif" },
        formatter: (v, i) => (i % 5 === 0 ? v : ""),
      },
    },
    yaxis: {
      labels: {
        style: { colors: isDark ? "#9CA3AF" : "#6B7280", fontSize: "11px", fontFamily: "Outfit, sans-serif" },
        formatter: (v) => `$${v}B`,
      },
    },
    grid: { borderColor: isDark ? "#374151" : "#F3F4F6", strokeDashArray: 4 },
    tooltip: { theme: isDark ? "dark" : "light", y: { formatter: (v) => `$${v}B` } },
    fill: {
      type: "gradient",
      gradient: { shade: "light", type: "vertical", shadeIntensity: 0.3, opacityFrom: 0.95, opacityTo: 0.65, stops: [0, 100] },
    },
  };

  const donutColors = ["#F59E0B", "#3B82F6", "#14B8A6", "#F43F5E", "#22C55E"];
  const donutLabels = ["BTC", "ETH", "SOL", "AVAX", "Others"];
  const donutVals   = [58, 24, 12, 4, 2];

  const donutOpts = {
    chart: { type: "donut", background: "transparent", toolbar: { show: false } },
    labels: donutLabels, colors: donutColors,
    legend: { show: false },
    dataLabels: { enabled: false },
    plotOptions: {
      pie: {
        donut: {
          size: "70%",
          labels: {
            show: true,
            total: {
              show: true, label: "Assets", fontSize: "11px",
              fontFamily: "Outfit, sans-serif", fontWeight: "500",
              color: isDark ? "#9CA3AF" : "#6B7280",
              formatter: () => "5",
            },
            value: { fontSize: "24px", fontFamily: "Outfit, sans-serif", fontWeight: "700", color: isDark ? "#FFF" : "#111827" },
          },
        },
      },
    },
    stroke: { width: 2, colors: [isDark ? "#1F2937" : "#FFF"] },
    tooltip: { theme: isDark ? "dark" : "light", y: { formatter: (v) => `${v}%` } },
  };

  return (
    <DashboardLayout title="Analytics">
      <Stack spacing={5} pb={6}>

        {/* Stat cards */}
        <Grid templateColumns={{ base: "1fr", sm: "repeat(2,1fr)", xl: "repeat(4,1fr)" }} gap={4}>
          {statCards.map(({ label, value, change, pos }) => (
            <Box
              key={label}
              bg={bg} border="1px solid" borderColor={border}
              borderRadius="2xl" p={5}
              transition="all 0.2s"
              _hover={{ boxShadow: "0 8px 24px rgba(0,0,0,0.08)", transform: "translateY(-2px)" }}
            >
              <Text fontSize="xs" fontWeight="500" color={textSec} textTransform="uppercase" letterSpacing="0.08em" mb={1}>{label}</Text>
              <Text fontSize="2xl" fontWeight="700" color={textPri} lineHeight="1.2">{value}</Text>
              <Text
                fontSize="12px" fontWeight="600" mt={2}
                color={pos === true ? "green.500" : pos === false ? "red.500" : textSec}
              >
                {change}
              </Text>
            </Box>
          ))}
        </Grid>

        {/* Price performance multi-line chart */}
        <Box bg={bg} border="1px solid" borderColor={border} borderRadius="2xl" p={5}>
          <Flex justify="space-between" align="center" mb={4} flexWrap="wrap" gap={3}>
            <Box>
              <Text fontSize="xs" fontWeight="500" color={textSec} textTransform="uppercase" letterSpacing="0.08em" mb={1}>
                Price Performance
              </Text>
              <Text fontSize="lg" fontWeight="700" color={textPri}>BTC · ETH · SOL</Text>
            </Box>
            <HStack spacing={0} bg={chipBg} borderRadius="xl" p="3px">
              {["1W", "1M", "3M"].map((r) => (
                <Box
                  key={r} px={3} py={1.5} borderRadius="lg" cursor="pointer"
                  fontSize="12px"
                  fontWeight={perfRange === r ? "600" : "500"}
                  color={perfRange === r ? textPri : textSec}
                  bg={perfRange === r ? chipActiveBg : "transparent"}
                  boxShadow={perfRange === r ? "0 1px 4px rgba(0,0,0,0.08)" : "none"}
                  onClick={() => setPerfRange(r)}
                  transition="all 0.15s" userSelect="none"
                >
                  {r}
                </Box>
              ))}
            </HStack>
          </Flex>
          <Box mx={-2}>
            <ReactApexChart
              options={lineOpts}
              series={[
                { name: "BTC", data: btcData },
                { name: "ETH", data: ethData },
                { name: "SOL", data: solData },
              ]}
              type="line"
              height={260}
            />
          </Box>
        </Box>

        {/* Volume + Allocation side by side */}
        <Grid templateColumns={{ base: "1fr", xl: "7fr 5fr" }} gap={5}>
          <Box bg={bg} border="1px solid" borderColor={border} borderRadius="2xl" p={5}>
            <Text fontSize="xs" fontWeight="500" color={textSec} textTransform="uppercase" letterSpacing="0.08em" mb={1}>
              Market Volume
            </Text>
            <Text fontSize="lg" fontWeight="700" color={textPri} mb={4}>Total 30-Day Volume</Text>
            <Box mx={-2}>
              <ReactApexChart
                options={barOpts}
                series={[{ name: "Volume", data: volumeData }]}
                type="bar"
                height={200}
              />
            </Box>
          </Box>

          <Box bg={bg} border="1px solid" borderColor={border} borderRadius="2xl" p={5}>
            <Text fontSize="xs" fontWeight="500" color={textSec} textTransform="uppercase" letterSpacing="0.08em" mb={2}>
              Volume by Asset
            </Text>
            <ReactApexChart options={donutOpts} series={donutVals} type="donut" height={200} />
            <Stack spacing={2} mt={3}>
              {donutLabels.map((l, i) => (
                <Flex key={l} justify="space-between" align="center">
                  <Flex align="center" gap={2}>
                    <Box w="10px" h="10px" borderRadius="3px" bg={donutColors[i]} />
                    <Text fontSize="13px" fontWeight="500" color={textPri}>{l}</Text>
                  </Flex>
                  <Text fontSize="13px" fontWeight="600" color={textSec}>{donutVals[i]}%</Text>
                </Flex>
              ))}
            </Stack>
          </Box>
        </Grid>

      </Stack>
    </DashboardLayout>
  );
};

export default Analytics;
