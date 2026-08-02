import {
  Badge, Box, Flex, Icon, Table, Tbody, Td, Text, Th, Thead, Tr,
  useColorModeValue,
} from "@chakra-ui/react";
import { FiArrowDownLeft, FiArrowUpRight } from "react-icons/fi";
import { BiBitcoin } from "react-icons/bi";
import { SiEthereum } from "react-icons/si";
import { TbCurrencySolana } from "react-icons/tb";

const rows = [
  { id: "TXN001", type: "Buy",  asset: "Bitcoin",  symbol: "BTC", icon: BiBitcoin,       amount: "+0.0124 BTC", inr: "₹53,620",   date: "2 Aug, 10:14 AM",  status: "Completed" },
  { id: "TXN002", type: "Sell", asset: "Ethereum", symbol: "ETH", icon: SiEthereum,      amount: "-0.45 ETH",   inr: "₹1,12,450", date: "1 Aug, 6:32 PM",   status: "Completed" },
  { id: "TXN003", type: "Buy",  asset: "Solana",   symbol: "SOL", icon: TbCurrencySolana, amount: "+12 SOL",    inr: "₹15,360",   date: "31 Jul, 3:18 PM",  status: "Completed" },
  { id: "TXN004", type: "Buy",  asset: "Bitcoin",  symbol: "BTC", icon: BiBitcoin,       amount: "+0.008 BTC",  inr: "₹34,560",   date: "29 Jul, 11:05 AM", status: "Pending" },
  { id: "TXN005", type: "Sell", asset: "Ethereum", symbol: "ETH", icon: SiEthereum,      amount: "-1.2 ETH",    inr: "₹2,98,000", date: "28 Jul, 8:45 AM",  status: "Failed" },
];

const statusConfig = {
  Completed: { colorScheme: "green" },
  Pending:   { colorScheme: "yellow" },
  Failed:    { colorScheme: "red" },
};

const Transactions = () => {
  const bg       = useColorModeValue("white", "gray.800");
  const border   = useColorModeValue("gray.200", "gray.700");
  const textPri  = useColorModeValue("gray.900", "white");
  const textSec  = useColorModeValue("gray.500", "gray.400");
  const rowHover = useColorModeValue("gray.50", "rgba(255,255,255,0.03)");
  const theadBg  = useColorModeValue("gray.50", "gray.900");

  return (
    <Box
      bg={bg}
      border="1px solid"
      borderColor={border}
      borderRadius="2xl"
      overflow="hidden"
    >
      <Flex justify="space-between" align="center" px={6} py={4} borderBottom="1px solid" borderBottomColor={border}>
        <Box>
          <Text fontWeight="700" fontSize="md" color={textPri}>Recent Transactions</Text>
          <Text fontSize="xs" color={textSec} mt={0.5}>Last 7 days activity</Text>
        </Box>
        <Text
          fontSize="sm" fontWeight="600" color="teal.500"
          cursor="pointer" _hover={{ color: "teal.600" }}
        >
          View All
        </Text>
      </Flex>

      <Box overflowX="auto">
        <Table variant="unstyled" size="sm">
          <Thead bg={theadBg}>
            <Tr>
              {["Asset", "Type", "Amount", "Date", "Status"].map((h) => (
                <Th
                  key={h}
                  px={6} py={3}
                  fontSize="11px"
                  fontWeight="600"
                  color={textSec}
                  textTransform="uppercase"
                  letterSpacing="0.07em"
                  borderBottom="1px solid"
                  borderBottomColor={border}
                >
                  {h}
                </Th>
              ))}
            </Tr>
          </Thead>
          <Tbody>
            {rows.map((row) => (
              <Tr
                key={row.id}
                _hover={{ bg: rowHover }}
                transition="background 0.15s"
              >
                <Td px={6} py={4} borderBottom="1px solid" borderBottomColor={border}>
                  <Flex align="center" gap={3}>
                    <Flex
                      w="36px" h="36px"
                      borderRadius="10px"
                      bg={row.type === "Buy" ? "rgba(20,184,166,0.1)" : "rgba(244,63,94,0.1)"}
                      align="center" justify="center"
                      flexShrink={0}
                    >
                      <Icon as={row.icon} fontSize="18px" color={row.type === "Buy" ? "teal.500" : "red.500"} />
                    </Flex>
                    <Box>
                      <Text fontSize="sm" fontWeight="600" color={textPri}>{row.asset}</Text>
                      <Text fontSize="11px" color={textSec}>{row.symbol}</Text>
                    </Box>
                  </Flex>
                </Td>

                <Td px={6} py={4} borderBottom="1px solid" borderBottomColor={border}>
                  <Flex align="center" gap={1.5}>
                    <Icon
                      as={row.type === "Buy" ? FiArrowDownLeft : FiArrowUpRight}
                      fontSize="13px"
                      color={row.type === "Buy" ? "teal.500" : "red.500"}
                    />
                    <Text fontSize="sm" fontWeight="500" color={row.type === "Buy" ? "teal.500" : "red.500"}>
                      {row.type}
                    </Text>
                  </Flex>
                </Td>

                <Td px={6} py={4} borderBottom="1px solid" borderBottomColor={border}>
                  <Text fontSize="sm" fontWeight="600" color={textPri}>{row.amount}</Text>
                  <Text fontSize="11px" color={textSec}>{row.inr}</Text>
                </Td>

                <Td px={6} py={4} borderBottom="1px solid" borderBottomColor={border}>
                  <Text fontSize="sm" color={textSec}>{row.date}</Text>
                </Td>

                <Td px={6} py={4} borderBottom="1px solid" borderBottomColor={border}>
                  <Badge
                    {...statusConfig[row.status]}
                    variant="subtle"
                    px={2.5} py={1}
                    borderRadius="md"
                    fontSize="11px"
                    fontWeight="600"
                    textTransform="capitalize"
                  >
                    {row.status}
                  </Badge>
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </Box>
    </Box>
  );
};

export default Transactions;
