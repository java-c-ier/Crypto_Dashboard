import { Box, Flex, Icon, Stack, Text, useColorModeValue } from "@chakra-ui/react";

const SupportCard = ({ leftComponent, icon, title, text }) => {
  const textPri = useColorModeValue("gray.900", "white");
  const textSec = useColorModeValue("gray.500", "gray.400");

  return (
    <Flex gap={8} align="flex-start" flexDir={{ base: "column", xl: "row" }}>
      <Stack spacing={3} w={{ base: "full", xl: "280px" }} flexShrink={0}>
        <Icon as={icon} boxSize={6} color="teal.500" />
        <Text fontWeight="700" fontSize="lg" color={textPri}>{title}</Text>
        <Text fontSize="sm" color={textSec} lineHeight="1.6">{text}</Text>
      </Stack>
      <Box flex="1" maxW="600px">{leftComponent}</Box>
    </Flex>
  );
};

export default SupportCard;
