import {
  Box, Button, Checkbox, FormControl, FormLabel, HStack,
  Input, Stack, Text, Textarea, useColorModeValue,
} from "@chakra-ui/react";

const ContactCard = () => {
  const bg     = useColorModeValue("white", "gray.800");
  const border = useColorModeValue("gray.200", "gray.700");
  const textSec = useColorModeValue("gray.500", "gray.400");

  return (
    <Box
      bg={bg}
      border="1px solid"
      borderColor={border}
      borderRadius="2xl"
      p={6}
    >
      <Stack spacing={5}>
        <Text fontSize="sm" color={textSec} lineHeight="1.6">
          You will receive response within 24 hours of time of submit.
        </Text>

        <HStack flexDir={{ base: "column", md: "row" }} spacing={4} align="stretch">
          <FormControl>
            <FormLabel fontSize="sm">Name</FormLabel>
            <Input placeholder="Enter Your Name.." />
          </FormControl>
          <FormControl>
            <FormLabel fontSize="sm">Surname</FormLabel>
            <Input placeholder="Enter Your Surname.." />
          </FormControl>
        </HStack>

        <FormControl>
          <FormLabel fontSize="sm">Email</FormLabel>
          <Input type="email" placeholder="Enter Your Email.." />
        </FormControl>

        <FormControl>
          <FormLabel fontSize="sm">Message</FormLabel>
          <Textarea placeholder="Enter Your Message.." rows={4} />
        </FormControl>

        <Checkbox defaultChecked colorScheme="teal">
          <Text fontSize="xs">
            I agree with{" "}
            <Box as="span" color="teal.500" cursor="pointer">Terms & Conditions.</Box>
          </Text>
        </Checkbox>

        <Stack spacing={2}>
          <Button colorScheme="teal" fontSize="sm" borderRadius="xl">Send a Message</Button>
          <Button colorScheme="gray" variant="outline" fontSize="sm" borderRadius="xl">Book a Meeting</Button>
        </Stack>
      </Stack>
    </Box>
  );
};

export default ContactCard;
