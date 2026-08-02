import { chakra } from "@chakra-ui/react";

export const CustomCard = chakra("div", {
  baseStyle: {
    bg: "white",
    borderRadius: "xl",
    p: "6",
    boxShadow: "0 1px 3px rgba(0,0,0,0.04), 0 8px 24px rgba(0,0,0,0.06)",
    transition: "box-shadow 0.2s, transform 0.2s",
    _hover: {
      boxShadow: "0 4px 32px rgba(13, 148, 136, 0.12)",
    },
  },
});
