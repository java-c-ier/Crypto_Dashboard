import { Box, Button, Tag, Text } from "@chakra-ui/react";
import { CustomCard } from "../../../chakra/CustomCard";

const accentConfig = {
  teal:  { cardBg: "white",    tagBg: "teal.500",  tagColor: "white", btnScheme: "teal",  isDark: false },
  blue:  { cardBg: "#2563EB",  tagBg: "white",     tagColor: "blue.700", btnScheme: null, isDark: true  },
  green: { cardBg: "white",    tagBg: "green.500", tagColor: "white", btnScheme: "green", isDark: false },
  amber: { cardBg: "white",    tagBg: "amber.500", tagColor: "white", btnScheme: "yellow",isDark: false },
};

const InfoCard = ({ imgUrl, text, tagText, inverted, accent = "teal" }) => {
  const cfg = accentConfig[inverted ? "blue" : accent] || accentConfig.teal;

  return (
    <CustomCard
      bgColor={cfg.cardBg}
      bgImage={imgUrl}
      bgSize="cover"
      bgRepeat="no-repeat"
      position="relative"
      overflow="hidden"
      boxShadow={
        cfg.isDark
          ? "0 20px 60px rgba(37, 99, 235, 0.30)"
          : "0 1px 3px rgba(0,0,0,0.04), 0 8px 24px rgba(0,0,0,0.06)"
      }
    >
      {cfg.isDark && (
        <Box
          position="absolute"
          inset="0"
          bgGradient="linear(135deg, blackAlpha.300, transparent)"
          borderRadius="xl"
          pointerEvents="none"
        />
      )}

      <Box position="relative">
        <Tag
          bg={cfg.tagBg}
          color={cfg.tagColor}
          borderRadius="full"
          fontWeight="semibold"
          fontSize="xs"
          px="3"
          py="1"
        >
          {tagText}
        </Tag>
        <Text
          mt="4"
          fontWeight="semibold"
          textStyle="h5"
          color={cfg.isDark ? "white" : "black.80"}
          lineHeight="1.4"
        >
          {text}
        </Text>
        {cfg.isDark ? (
          <Button
            mt="4"
            size="sm"
            borderRadius="xl"
            bg="whiteAlpha.200"
            color="white"
            border="1px solid"
            borderColor="whiteAlpha.300"
            boxShadow="none"
            _hover={{ bg: "whiteAlpha.300" }}
            fontSize="xs"
            fontWeight="medium"
          >
            Learn More →
          </Button>
        ) : (
          <Button
            mt="4"
            size="sm"
            borderRadius="xl"
            colorScheme={cfg.btnScheme}
            variant="ghost"
            boxShadow="none"
            fontSize="xs"
            fontWeight="medium"
          >
            Learn More →
          </Button>
        )}
      </Box>
    </CustomCard>
  );
};

export default InfoCard;
