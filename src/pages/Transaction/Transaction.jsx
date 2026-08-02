import {
  Box, Button, Flex, HStack, Icon, Input, InputGroup, InputLeftElement,
  Tab, TabPanel, TabPanels, Tabs, Tag, useColorModeValue,
} from "@chakra-ui/react";
import { useState } from "react";
import { AiOutlineDownload } from "react-icons/ai";
import { BsSearch } from "react-icons/bs";
import DashboardLayout from "../../components/DashboardLayout";
import TransactionTable from "./components/TransactionTable";

const ALL_TRANSACTIONS = [
  // ── Deposits ─────────────────────────────────────────────────────────────
  { id: "DEP-0012", date: "2024-08-02", time: "10:14 AM", category: "deposit",  type: { name: "INR Deposit",  tag: "UPI"          }, amount: "+₹1,00,000", status: "completed"  },
  { id: "DEP-0011", date: "2024-07-28", time: "03:45 PM", category: "deposit",  type: { name: "INR Deposit",  tag: "NEFT"         }, amount: "+₹50,000",   status: "completed"  },
  { id: "DEP-0010", date: "2024-07-22", time: "11:00 AM", category: "deposit",  type: { name: "BTC Deposit",  tag: "On-chain"     }, amount: "+0.2500 BTC", status: "completed"  },
  { id: "DEP-0009", date: "2024-07-15", time: "09:30 AM", category: "deposit",  type: { name: "ETH Deposit",  tag: "On-chain"     }, amount: "+1.8000 ETH", status: "completed"  },
  { id: "DEP-0008", date: "2024-07-10", time: "02:20 PM", category: "deposit",  type: { name: "INR Deposit",  tag: "E-Transfer"   }, amount: "+₹75,000",   status: "processing" },
  { id: "DEP-0007", date: "2024-07-05", time: "08:55 AM", category: "deposit",  type: { name: "SOL Deposit",  tag: "On-chain"     }, amount: "+25.000 SOL", status: "completed"  },
  { id: "DEP-0006", date: "2024-06-30", time: "05:10 PM", category: "deposit",  type: { name: "INR Deposit",  tag: "IMPS"         }, amount: "+₹30,000",   status: "pending"    },

  // ── Withdrawals ───────────────────────────────────────────────────────────
  { id: "WDR-0009", date: "2024-08-01", time: "06:32 PM", category: "withdraw", type: { name: "INR Withdraw", tag: "NEFT"         }, amount: "-₹40,000",   status: "completed"  },
  { id: "WDR-0008", date: "2024-07-25", time: "04:15 PM", category: "withdraw", type: { name: "BTC Withdraw", tag: "On-chain"     }, amount: "-0.1200 BTC", status: "completed"  },
  { id: "WDR-0007", date: "2024-07-19", time: "01:00 PM", category: "withdraw", type: { name: "INR Withdraw", tag: "Wire Transfer" }, amount: "-₹55,000",  status: "processing" },
  { id: "WDR-0006", date: "2024-07-12", time: "10:40 AM", category: "withdraw", type: { name: "ETH Withdraw", tag: "On-chain"     }, amount: "-0.5000 ETH", status: "completed"  },
  { id: "WDR-0005", date: "2024-07-08", time: "03:50 PM", category: "withdraw", type: { name: "INR Withdraw", tag: "UPI"          }, amount: "-₹20,000",   status: "failed"     },
  { id: "WDR-0004", date: "2024-07-02", time: "11:25 AM", category: "withdraw", type: { name: "SOL Withdraw", tag: "On-chain"     }, amount: "-10.000 SOL", status: "completed"  },

  // ── Trades ────────────────────────────────────────────────────────────────
  { id: "TRD-0024", date: "2024-08-02", time: "10:30 AM", category: "trade",    type: { name: "Buy",          tag: "BTC/INR"      }, amount: "+0.0124 BTC", status: "completed"  },
  { id: "TRD-0023", date: "2024-08-01", time: "07:15 PM", category: "trade",    type: { name: "Sell",         tag: "ETH/INR"      }, amount: "-0.4500 ETH", status: "completed"  },
  { id: "TRD-0022", date: "2024-07-31", time: "03:18 PM", category: "trade",    type: { name: "Buy",          tag: "SOL/INR"      }, amount: "+12.000 SOL", status: "completed"  },
  { id: "TRD-0021", date: "2024-07-29", time: "11:05 AM", category: "trade",    type: { name: "Buy",          tag: "BTC/INR"      }, amount: "+0.0080 BTC", status: "pending"    },
  { id: "TRD-0020", date: "2024-07-28", time: "08:45 AM", category: "trade",    type: { name: "Sell",         tag: "ETH/INR"      }, amount: "-1.2000 ETH", status: "failed"     },
  { id: "TRD-0019", date: "2024-07-26", time: "02:30 PM", category: "trade",    type: { name: "Buy",          tag: "AVAX/INR"     }, amount: "+18.000 AVAX",status: "completed"  },
  { id: "TRD-0018", date: "2024-07-24", time: "09:00 AM", category: "trade",    type: { name: "Sell",         tag: "SOL/INR"      }, amount: "-5.000 SOL",  status: "completed"  },
  { id: "TRD-0017", date: "2024-07-22", time: "04:45 PM", category: "trade",    type: { name: "Buy",          tag: "BTC/INR"      }, amount: "+0.0200 BTC", status: "cancelled"  },
  { id: "TRD-0016", date: "2024-07-20", time: "12:10 PM", category: "trade",    type: { name: "Buy",          tag: "LINK/INR"     }, amount: "+52.000 LINK",status: "completed"  },
  { id: "TRD-0015", date: "2024-07-18", time: "10:00 AM", category: "trade",    type: { name: "Sell",         tag: "BTC/INR"      }, amount: "-0.0500 BTC", status: "completed"  },
];

const TABS = [
  { name: "All",      filter: null        },
  { name: "Deposit",  filter: "deposit"   },
  { name: "Withdraw", filter: "withdraw"  },
  { name: "Trade",    filter: "trade"     },
];

const TransactionPage = () => {
  const [search, setSearch] = useState("");

  const bg      = useColorModeValue("white", "gray.800");
  const border  = useColorModeValue("gray.200", "gray.700");
  const textSec = useColorModeValue("gray.500", "gray.400");
  const inputBg = useColorModeValue("gray.50", "gray.900");

  const getRows = (filter) => {
    const base = filter
      ? ALL_TRANSACTIONS.filter((r) => r.category === filter)
      : ALL_TRANSACTIONS;
    if (!search.trim()) return base;
    const q = search.toLowerCase();
    return base.filter(
      (r) =>
        r.id.toLowerCase().includes(q) ||
        r.type.name.toLowerCase().includes(q) ||
        (r.type.tag && r.type.tag.toLowerCase().includes(q)) ||
        r.amount.toLowerCase().includes(q)
    );
  };

  return (
    <DashboardLayout title="Transactions">
      <Flex justify="flex-end" mb={4}>
        <Button
          leftIcon={<Icon as={AiOutlineDownload} />}
          colorScheme="teal"
          size="sm"
          borderRadius="xl"
        >
          Export CSV
        </Button>
      </Flex>

      <Box bg={bg} border="1px solid" borderColor={border} borderRadius="2xl" overflow="hidden">
        <Tabs variant="unstyled">
          <Flex
            justify="space-between"
            align="center"
            px={6} pt={4} pb={0}
            borderBottom="1px solid" borderBottomColor={border}
            flexWrap="wrap" gap={3}
          >
            <HStack spacing={0}>
              {TABS.map((tab) => {
                const count = (tab.filter
                  ? ALL_TRANSACTIONS.filter((r) => r.category === tab.filter)
                  : ALL_TRANSACTIONS
                ).length;
                return (
                  <Tab
                    key={tab.name}
                    display="flex" gap={2} pb={4}
                    fontSize="sm" fontWeight="500"
                    color={textSec}
                    borderBottom="2px solid transparent"
                    _selected={{ color: "teal.500", borderBottomColor: "teal.500", fontWeight: "600" }}
                    px={3}
                  >
                    {tab.name}
                    <Tag colorScheme="gray" borderRadius="full" size="sm" fontSize="10px">
                      {count}
                    </Tag>
                  </Tab>
                );
              })}
            </HStack>

            <InputGroup maxW="200px" size="sm" mb={4}>
              <InputLeftElement pointerEvents="none">
                <Icon as={BsSearch} color={textSec} fontSize="13px" />
              </InputLeftElement>
              <Input
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                borderRadius="lg"
                bg={inputBg}
                border="1px solid"
                borderColor={border}
              />
            </InputGroup>
          </Flex>

          <TabPanels>
            {TABS.map((tab) => (
              <TabPanel key={tab.name} p={0}>
                <TransactionTable rows={getRows(tab.filter)} />
              </TabPanel>
            ))}
          </TabPanels>
        </Tabs>
      </Box>
    </DashboardLayout>
  );
};

export default TransactionPage;
