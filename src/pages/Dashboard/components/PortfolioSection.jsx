import { Box, Button, Flex, HStack, Icon, Stack, Tag, Text } from "@chakra-ui/react";
import { AiOutlineInfoCircle, AiOutlineArrowDown, AiOutlineArrowUp } from "react-icons/ai";
import { FaBtc } from "react-icons/fa";

const PortfolioSection = () => {
  return (
    <Box
      bgGradient="linear(135deg, #0D9488 0%, #2563EB 55%, #16A34A 100%)"
      borderRadius="2xl"
      p={{ base: 5, md: 8 }}
      position="relative"
      overflow="hidden"
      boxShadow="0 20px 60px rgba(13, 148, 136, 0.30)"
    >
      {/* Decorative blobs */}
      <Box position="absolute" top="-60px" right="-60px" boxSize="240px" borderRadius="full" bg="whiteAlpha.100" pointerEvents="none" />
      <Box position="absolute" bottom="-80px" left="40%" boxSize="200px" borderRadius="full" bg="whiteAlpha.50" pointerEvents="none" />
      <Box position="absolute" top="10px" left="-40px" boxSize="140px" borderRadius="full" bg="whiteAlpha.50" pointerEvents="none" />

      <Flex
        justify="space-between"
        align={{ base: "flex-start", xl: "center" }}
        direction={{ base: "column", xl: "row" }}
        gap={{ base: 5, xl: 0 }}
        position="relative"
      >
        <Flex gap={{ base: 5, xl: 12 }} align={{ base: "flex-start", xl: "center" }} direction={{ base: "column", xl: "row" }}>
          <Stack spacing="1">
            <HStack color="whiteAlpha.700">
              <Text fontSize="sm" fontWeight="medium">Total Portfolio Value</Text>
              <Icon as={AiOutlineInfoCircle} />
            </HStack>
            <Text color="white" fontSize={{ base: "2xl", md: "4xl" }} fontWeight="bold" lineHeight="1.1">
              ₹ 112,312.24
            </Text>
            <HStack spacing="2" mt="1">
              <Tag bg="rgba(52,211,153,0.25)" color="green.200" borderRadius="full" fontSize="xs" fontWeight="semibold">
                ▲ +2.4% today
              </Tag>
            </HStack>
          </Stack>

          <Stack spacing="1">
            <HStack color="whiteAlpha.700">
              <Text fontSize="sm" fontWeight="medium">Wallet Balances</Text>
            </HStack>
            <Flex gap={3} align={{ base: "flex-start", sm: "center" }} direction={{ base: "column", sm: "row" }}>
              <HStack>
                <Flex w="24px" h="24px" borderRadius="full" bg="amber.400" align="center" justify="center">
                  <Icon as={FaBtc} fontSize="13px" color="white" />
                </Flex>
                <Text color="white" fontSize={{ base: "lg", md: "xl" }} fontWeight="semibold">22.39401000</Text>
                <Tag bg="whiteAlpha.200" color="amber.200" fontWeight="semibold" borderRadius="full" fontSize="xs">BTC</Tag>
              </HStack>
              <Box w="1px" h="5" bg="whiteAlpha.300" display={{ base: "none", sm: "block" }} />
              <HStack>
                <Text color="white" fontSize={{ base: "lg", md: "xl" }} fontWeight="semibold">₹ 1,300.00</Text>
                <Tag bg="whiteAlpha.200" color="sky.200" borderRadius="full" fontSize="xs">INR</Tag>
              </HStack>
            </Flex>
          </Stack>
        </Flex>

        <HStack spacing="3" flexShrink={0}>
          <Button
            leftIcon={<Icon as={AiOutlineArrowDown} />}
            bg="whiteAlpha.200"
            color="white"
            borderRadius="xl"
            border="1px solid"
            borderColor="whiteAlpha.300"
            boxShadow="none"
            size={{ base: "sm", md: "md" }}
            _hover={{ bg: "whiteAlpha.300", transform: "translateY(-1px)" }}
            _active={{ transform: "translateY(0)" }}
            transition="all 0.2s"
          >
            Deposit
          </Button>
          <Button
            leftIcon={<Icon as={AiOutlineArrowUp} />}
            bg="white"
            color="teal.700"
            borderRadius="xl"
            boxShadow="0 4px 14px rgba(0,0,0,0.15)"
            size={{ base: "sm", md: "md" }}
            _hover={{ bg: "green.50", transform: "translateY(-1px)", boxShadow: "0 6px 20px rgba(0,0,0,0.2)" }}
            _active={{ transform: "translateY(0)" }}
            transition="all 0.2s"
          >
            Withdraw
          </Button>
        </HStack>
      </Flex>
    </Box>
  );
};

export default PortfolioSection;
