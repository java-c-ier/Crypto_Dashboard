import {
  Badge, Box, Flex, Stack, Table, Tbody, Td, Text, Th, Thead, Tr,
  useColorModeValue,
} from "@chakra-ui/react";

const statusConfig = {
  pending:    { colorScheme: "gray"   },
  processing: { colorScheme: "yellow" },
  completed:  { colorScheme: "green"  },
  cancelled:  { colorScheme: "red"    },
  failed:     { colorScheme: "red"    },
};

const TransactionTable = ({ rows }) => {
  const textPri  = useColorModeValue("gray.900", "white");
  const textSec  = useColorModeValue("gray.500", "gray.400");
  const border   = useColorModeValue("gray.200", "gray.700");
  const theadBg  = useColorModeValue("gray.50", "gray.900");
  const rowHover = useColorModeValue("gray.50", "rgba(255,255,255,0.03)");
  const emptyColor = useColorModeValue("gray.400", "gray.500");

  if (!rows || rows.length === 0) {
    return (
      <Flex align="center" justify="center" py={16}>
        <Text fontSize="sm" color={emptyColor}>No transactions found.</Text>
      </Flex>
    );
  }

  return (
    <Box overflowX="auto">
      <Table variant="unstyled" size="sm">
        <Thead bg={theadBg}>
          <Tr>
            {["ID", "Date & Time", "Type", "Amount", "Status"].map((h) => (
              <Th
                key={h}
                px={6} py={3}
                fontSize="11px" fontWeight="600"
                color={textSec}
                textTransform="uppercase" letterSpacing="0.07em"
                borderBottom="1px solid" borderBottomColor={border}
              >
                {h}
              </Th>
            ))}
          </Tr>
        </Thead>
        <Tbody>
          {rows.map((row) => (
            <Tr key={row.id} _hover={{ bg: rowHover }} transition="background 0.15s">
              <Td px={6} py={4} borderBottom="1px solid" borderBottomColor={border}>
                <Text fontSize="sm" fontWeight="600" color={textPri} fontFamily="mono">{row.id}</Text>
              </Td>
              <Td px={6} py={4} borderBottom="1px solid" borderBottomColor={border}>
                <Stack spacing={0}>
                  <Text fontSize="sm" fontWeight="500" color={textPri}>{row.date}</Text>
                  <Text fontSize="11px" color={textSec}>{row.time}</Text>
                </Stack>
              </Td>
              <Td px={6} py={4} borderBottom="1px solid" borderBottomColor={border}>
                <Stack spacing={0}>
                  <Text fontSize="sm" fontWeight="500" color={textPri}>{row.type.name}</Text>
                  {row.type.tag && <Text fontSize="11px" color={textSec}>{row.type.tag}</Text>}
                </Stack>
              </Td>
              <Td px={6} py={4} borderBottom="1px solid" borderBottomColor={border}>
                <Text
                  fontSize="sm" fontWeight="600"
                  color={
                    row.amount.startsWith("+") ? "green.500"
                    : row.amount.startsWith("-") ? "red.500"
                    : textPri
                  }
                >
                  {row.amount}
                </Text>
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
  );
};

export default TransactionTable;
