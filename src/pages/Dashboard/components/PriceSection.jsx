import {
  Box,
  Button,
  Flex,
  HStack,
  Icon,
  Image,
  Stack,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Tag,
  Text,
} from "@chakra-ui/react";
import { CustomCard } from "../../../chakra/CustomCard";
import { BsArrowUpRight } from "react-icons/bs";
import { AiFillPlusCircle, AiOutlineMinusCircle } from "react-icons/ai";
import { FaBtc } from "react-icons/fa";

const PriceSection = () => {
  const timestamps = ["7:15 PM", "7:55 PM", "8:55 PM", "9:55 PM", "10:55 PM"];

  return (
    <CustomCard>
      <Flex justify="space-between" align="start" mb="4">
        <Stack spacing="1">
          <HStack color="black.60">
            <Icon as={FaBtc} color="orange.400" fontSize="18px" />
            <Text fontSize="sm" fontWeight="medium" color="black.60">Bitcoin</Text>
            <Tag colorScheme="gray" fontSize="xs" borderRadius="full">BTC</Tag>
          </HStack>
          <HStack align="baseline" spacing="2">
            <Text fontSize="2xl" fontWeight="bold" color="p.black">
              22.39401000
            </Text>
            <HStack
              bg="green.50"
              color="green.600"
              px="2"
              py="0.5"
              borderRadius="full"
              fontSize="xs"
              fontWeight="semibold"
            >
              <Icon as={BsArrowUpRight} fontSize="10px" />
              <Text>22%</Text>
            </HStack>
          </HStack>
        </Stack>
        <HStack spacing="2">
          <Button
            leftIcon={<Icon as={AiFillPlusCircle} />}
            size="sm"
            borderRadius="xl"
            fontSize="sm"
            colorScheme="orange"
          >
            Buy
          </Button>
          <Button
            leftIcon={<Icon as={AiOutlineMinusCircle} />}
            size="sm"
            borderRadius="xl"
            fontSize="sm"
            colorScheme="gray"
            variant="outline"
            boxShadow="none"
          >
            Sell
          </Button>
        </HStack>
      </Flex>

      <Tabs variant="soft-rounded">
        <Flex justify="end" mb="2">
          <TabList bg="black.5" p="3px" borderRadius="lg">
            {["1H", "1D", "1W", "1M"].map((tab) => (
              <Tab
                key={tab}
                fontSize="xs"
                fontWeight="semibold"
                px="12px"
                py="5px"
                borderRadius="md"
                _selected={{ bg: "white", color: "teal.700", boxShadow: "0 1px 4px rgba(0,0,0,0.08)" }}
                color="black.60"
              >
                {tab}
              </Tab>
            ))}
          </TabList>
        </Flex>
        <TabPanels>
          <TabPanel px="0" pb="0">
            <Box position="relative">
              <Image w="100%" src="/graph.svg" mt="1rem" />
              <HStack justify="space-between" mt="2">
                {timestamps.map((timestamp) => (
                  <Text key={timestamp} fontSize="xs" color="black.60">
                    {timestamp}
                  </Text>
                ))}
              </HStack>
            </Box>
          </TabPanel>
          <TabPanel />
          <TabPanel />
          <TabPanel />
        </TabPanels>
      </Tabs>
    </CustomCard>
  );
};

export default PriceSection;
