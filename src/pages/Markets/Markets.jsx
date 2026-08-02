import {
  Box, Button, Flex, Icon, Input, InputGroup, InputLeftElement,
  Stack, Table, Tbody, Td, Text, Th, Thead, Tr, useColorModeValue,
} from "@chakra-ui/react";
import { useState } from "react";
import { FiArrowDownRight, FiArrowUpRight, FiSearch, FiStar } from "react-icons/fi";
import DashboardLayout from "../../components/DashboardLayout";

const coins = [
  { rank: 1,  name: "Bitcoin",    symbol: "BTC",  color: "#F59E0B", bg: "rgba(245,158,11,0.12)",  price: 43250.00, change24h:  2.18, change7d:  5.43, volume: "$28.4B", mktCap: "$847B",  ath: "$69,044" },
  { rank: 2,  name: "Ethereum",   symbol: "ETH",  color: "#3B82F6", bg: "rgba(59,130,246,0.12)",  price: 2284.50,  change24h: -1.05, change7d:  3.21, volume: "$14.2B", mktCap: "$274B",  ath: "$4,891" },
  { rank: 3,  name: "BNB",        symbol: "BNB",  color: "#F59E0B", bg: "rgba(245,158,11,0.10)",  price: 412.30,   change24h:  0.87, change7d: -2.14, volume: "$1.8B",  mktCap: "$63B",   ath: "$690" },
  { rank: 4,  name: "Solana",     symbol: "SOL",  color: "#14B8A6", bg: "rgba(20,184,166,0.12)",  price: 104.20,   change24h:  3.42, change7d:  8.91, volume: "$3.1B",  mktCap: "$45B",   ath: "$260" },
  { rank: 5,  name: "XRP",        symbol: "XRP",  color: "#22C55E", bg: "rgba(34,197,94,0.10)",   price: 0.6120,   change24h: -0.54, change7d:  1.23, volume: "$2.4B",  mktCap: "$33B",   ath: "$3.84" },
  { rank: 6,  name: "USDC",       symbol: "USDC", color: "#3B82F6", bg: "rgba(59,130,246,0.08)",  price: 1.0001,   change24h:  0.01, change7d:  0.02, volume: "$5.2B",  mktCap: "$32B",   ath: "$1.17" },
  { rank: 7,  name: "Cardano",    symbol: "ADA",  color: "#3B82F6", bg: "rgba(59,130,246,0.10)",  price: 0.4510,   change24h:  1.23, change7d: -3.45, volume: "$0.8B",  mktCap: "$15B",   ath: "$3.10" },
  { rank: 8,  name: "Dogecoin",   symbol: "DOGE", color: "#F59E0B", bg: "rgba(245,158,11,0.10)",  price: 0.0852,   change24h: -2.11, change7d:  4.67, volume: "$0.6B",  mktCap: "$12B",   ath: "$0.74" },
  { rank: 9,  name: "Avalanche",  symbol: "AVAX", color: "#F43F5E", bg: "rgba(244,63,94,0.10)",   price: 28.40,    change24h:  1.89, change7d:  6.22, volume: "$0.5B",  mktCap: "$11B",   ath: "$146" },
  { rank: 10, name: "Chainlink",  symbol: "LINK", color: "#3B82F6", bg: "rgba(59,130,246,0.10)",  price: 14.20,    change24h: -0.78, change7d:  2.10, volume: "$0.4B",  mktCap: "$8B",    ath: "$52.70" },
];

const ChangeCell = ({ val }) => {
  const pos = val >= 0;
  return (
    <Flex align="center" gap={1}>
      <Icon as={pos ? FiArrowUpRight : FiArrowDownRight} fontSize="13px" color={pos ? "green.500" : "red.500"} />
      <Text fontSize="sm" fontWeight="600" color={pos ? "green.500" : "red.500"}>
        {pos ? "+" : ""}{val.toFixed(2)}%
      </Text>
    </Flex>
  );
};

const Markets = () => {
  const [search, setSearch] = useState("");
  const [watchlist, setWatchlist] = useState(new Set([1, 4]));

  const bg       = useColorModeValue("white", "gray.800");
  const border   = useColorModeValue("gray.200", "gray.700");
  const textPri  = useColorModeValue("gray.900", "white");
  const textSec  = useColorModeValue("gray.500", "gray.400");
  const theadBg  = useColorModeValue("gray.50", "gray.900");
  const rowHover = useColorModeValue("gray.50", "rgba(255,255,255,0.03)");
  const inputBg  = useColorModeValue("gray.50", "gray.900");

  const filtered = coins.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.symbol.toLowerCase().includes(search.toLowerCase())
  );

  const toggleWatch = (rank) =>
    setWatchlist((prev) => {
      const next = new Set(prev);
      next.has(rank) ? next.delete(rank) : next.add(rank);
      return next;
    });

  return (
    <DashboardLayout title="Markets">
      {/* Header row */}
      <Flex justify="space-between" align="center" mb={5} flexWrap="wrap" gap={3}>
        <Box>
          <Text fontSize="xl" fontWeight="700" color={textPri}>Live Crypto Prices</Text>
          <Text fontSize="sm" color={textSec} mt={0.5}>Updated every 60 seconds</Text>
        </Box>
        <InputGroup maxW="280px" size="sm">
          <InputLeftElement pointerEvents="none">
            <Icon as={FiSearch} color={textSec} fontSize="13px" />
          </InputLeftElement>
          <Input
            placeholder="Search coin..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            bg={inputBg}
            border="1px solid"
            borderColor={border}
            borderRadius="xl"
          />
        </InputGroup>
      </Flex>

      {/* Highlights row */}
      <Flex gap={3} mb={5} overflowX="auto" pb={1}>
        {[
          { label: "Market Cap", value: "$1.42T", change: "+1.2%" },
          { label: "24h Volume", value: "$58.3B",  change: "+4.8%" },
          { label: "BTC Dominance", value: "51.3%", change: "-0.3%" },
          { label: "Active Coins", value: "2,843",  change: "+12" },
        ].map(({ label, value, change }) => {
          const pos = change.startsWith("+");
          return (
            <Box
              key={label}
              bg={bg}
              border="1px solid"
              borderColor={border}
              borderRadius="2xl"
              px={5} py={3}
              flexShrink={0}
            >
              <Text fontSize="xs" color={textSec} textTransform="uppercase" letterSpacing="0.07em" mb={1}>{label}</Text>
              <Flex align="baseline" gap={2}>
                <Text fontSize="lg" fontWeight="700" color={textPri}>{value}</Text>
                <Text fontSize="12px" fontWeight="600" color={pos ? "green.500" : "red.500"}>{change}</Text>
              </Flex>
            </Box>
          );
        })}
      </Flex>

      {/* Table */}
      <Box bg={bg} border="1px solid" borderColor={border} borderRadius="2xl" overflow="hidden">
        <Box overflowX="auto">
          <Table variant="unstyled" size="sm">
            <Thead bg={theadBg}>
              <Tr>
                {["#", "Coin", "Price", "24h %", "7d %", "Volume (24h)", "Market Cap", "ATH", ""].map((h) => (
                  <Th
                    key={h}
                    px={h === "#" ? 4 : 5} py={3}
                    fontSize="11px" fontWeight="600"
                    color={textSec}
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
              {filtered.map((coin) => (
                <Tr key={coin.rank} _hover={{ bg: rowHover }} transition="background 0.15s">
                  {/* Rank */}
                  <Td px={4} py={4} borderBottom="1px solid" borderBottomColor={border}>
                    <Text fontSize="sm" color={textSec} fontWeight="500">{coin.rank}</Text>
                  </Td>

                  {/* Coin */}
                  <Td px={5} py={4} borderBottom="1px solid" borderBottomColor={border}>
                    <Flex align="center" gap={3}>
                      <Flex
                        w="36px" h="36px" borderRadius="10px"
                        bg={coin.bg} align="center" justify="center"
                        flexShrink={0}
                      >
                        <Text fontSize="13px" fontWeight="800" color={coin.color}>{coin.symbol.slice(0, 2)}</Text>
                      </Flex>
                      <Stack spacing={0}>
                        <Text fontSize="sm" fontWeight="600" color={textPri}>{coin.name}</Text>
                        <Text fontSize="11px" color={textSec}>{coin.symbol}</Text>
                      </Stack>
                    </Flex>
                  </Td>

                  {/* Price */}
                  <Td px={5} py={4} borderBottom="1px solid" borderBottomColor={border}>
                    <Text fontSize="sm" fontWeight="700" color={textPri}>
                      ${coin.price < 1 ? coin.price.toFixed(4) : coin.price.toLocaleString()}
                    </Text>
                  </Td>

                  {/* 24h */}
                  <Td px={5} py={4} borderBottom="1px solid" borderBottomColor={border}>
                    <ChangeCell val={coin.change24h} />
                  </Td>

                  {/* 7d */}
                  <Td px={5} py={4} borderBottom="1px solid" borderBottomColor={border}>
                    <ChangeCell val={coin.change7d} />
                  </Td>

                  {/* Volume */}
                  <Td px={5} py={4} borderBottom="1px solid" borderBottomColor={border}>
                    <Text fontSize="sm" color={textPri} fontWeight="500">{coin.volume}</Text>
                  </Td>

                  {/* Market Cap */}
                  <Td px={5} py={4} borderBottom="1px solid" borderBottomColor={border}>
                    <Text fontSize="sm" color={textPri} fontWeight="500">{coin.mktCap}</Text>
                  </Td>

                  {/* ATH */}
                  <Td px={5} py={4} borderBottom="1px solid" borderBottomColor={border}>
                    <Text fontSize="sm" color={textSec}>{coin.ath}</Text>
                  </Td>

                  {/* Actions */}
                  <Td px={5} py={4} borderBottom="1px solid" borderBottomColor={border}>
                    <Flex align="center" gap={2}>
                      <Icon
                        as={FiStar}
                        fontSize="16px"
                        cursor="pointer"
                        color={watchlist.has(coin.rank) ? "amber.500" : textSec}
                        fill={watchlist.has(coin.rank) ? "#F59E0B" : "none"}
                        transition="all 0.15s"
                        onClick={() => toggleWatch(coin.rank)}
                      />
                      <Button
                        size="xs"
                        colorScheme="teal"
                        variant="outline"
                        borderRadius="lg"
                        fontSize="11px"
                        fontWeight="600"
                        px={3}
                      >
                        Trade
                      </Button>
                    </Flex>
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </Box>
      </Box>
    </DashboardLayout>
  );
};

export default Markets;
