import { Box, Center, Heading, Text, Button, VStack } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <Center minH="80vh" px={6} dir="rtl" bg="gray.50">
      <VStack spacing={4} textAlign="center">
        <Text
          fontSize={{ base: "7xl", md: "9xl" }}
          fontWeight="extrabold"
          lineHeight="1"
          color="teal.600"
        >
          404
        </Text>
        <Box w="60px" h="4px" bg="amber.400" borderRadius="full" />
        <Heading size="lg" color="gray.800" pt={2}>
          الصفحة دي مش موجودة
        </Heading>
        <Text color="gray.500" maxW="sm">
          يمكن يكون الرابط غلط، أو الصفحة اتشالت. جرّب ترجع للرئيسية وتدور تاني.
        </Text>
        <Button
          mt={4}
          bg="teal.600"
          color="white"
          _hover={{ bg: "teal.500" }}
          borderRadius="lg"
          px={8}
          onClick={() => navigate("/")}
        >
          العودة للرئيسية
        </Button>
      </VStack>
    </Center>
  );
};

export default NotFound;