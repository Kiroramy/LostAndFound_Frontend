import React from "react";
import { Box, Center, Heading, Text, Badge, HStack, Image } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { FiMapPin, FiImage } from "react-icons/fi";
import { imageUrl } from "../utils/Imageurl";

const ItemCard = ({ item, actions }) => {
  return (
    <Box
      borderWidth="1px"
      borderColor="gray.100"
      borderRadius="xl"
      overflow="hidden"
      bg="white"
      _hover={{ shadow: "md", transform: "translateY(-2px)" }}
      transition="all 0.2s"
    >
      <Box as={RouterLink} to={`/items/${item.id}`} display="block">
        <Box h="160px" bg="gray.100" overflow="hidden">
          {item.image ? (
            <Image
              src={imageUrl(item.image)}
              alt={item.title}
              w="full"
              h="full"
              objectFit="cover"
            />
          ) : (
            <Center h="full" color="gray.400">
              <FiImage size={32} />
            </Center>
          )}
        </Box>
        <Box p={4} pb={actions ? 2 : 4}>
          <HStack justify="space-between" mb={2}>
            <Badge colorScheme={item.type === "lost" ? "red" : "teal"}>
              {item.type === "lost" ? "مفقود" : "موجود"}
            </Badge>
            {item.status === "solved" && <Badge colorScheme="gray">تم الحل</Badge>}
          </HStack>
          <Heading size="sm" color="gray.800" lineClamp={1}>
            {item.title}
          </Heading>
          <HStack color="gray.500" fontSize="sm" mt={1} gap={1}>
            <FiMapPin />
            <Text lineClamp={1}>{item.location}</Text>
          </HStack>
        </Box>
      </Box>
      {actions && (
        <Box px={4} pb={4}>
          {actions}
        </Box>
      )}
    </Box>
  );
};

export default ItemCard;