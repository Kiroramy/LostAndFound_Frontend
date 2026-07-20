import React, { useEffect, useState } from "react";
import {
  Box,
  Container,
  Heading,
  Text,
  SimpleGrid,
  Tabs,
  Center,
  Spinner,
  Button,
  HStack,
} from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { FiPlus } from "react-icons/fi";
import api from "../services/api.js";
import ItemCard from "../components/Itemcard.jsx";

const filters = [
  { value: "", label: "الكل" },
  { value: "lost", label: "مفقودات" },
  { value: "found", label: "موجودات" },
];

const Home = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [type, setType] = useState("");

  useEffect(() => {
    setLoading(true);
    api
      .get("/items", { params: type ? { type } : {} })
      .then((res) => setItems(res.data.items || []))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, [type]);

  return (
    <Box bg="gray.50" minH="100vh" dir="rtl">
      <Container maxW="1200px" py={10}>
        <HStack justify="space-between" align="start" mb={6} flexWrap="wrap" gap={4}>
          <Box>
            <Heading size="lg" color="gray.800">
              المنشورات
            </Heading>
            <Text color="gray.500" mt={1}>
              دوّر على حاجتك أو ساعد حد يلاقي بتاعته
            </Text>
          </Box>
          <Button
            as={RouterLink}
            to="/items/new"
            bg="teal.600"
            color="white"
            _hover={{ bg: "teal.500" }}
            borderRadius="lg"
          >
            <FiPlus /> أضف بلاغ
          </Button>
        </HStack>

        <Tabs.Root value={type} onValueChange={(e) => setType(e.value)} mb={8}>
          <Tabs.List>
            {filters.map((f) => (
              <Tabs.Trigger key={f.value} value={f.value}>
                {f.label}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
        </Tabs.Root>

        {loading ? (
          <Center py={20}>
            <Spinner size="lg" color="teal.500" />
          </Center>
        ) : items.length === 0 ? (
          <Center py={20} flexDir="column" color="gray.400">
            <Text fontSize="lg">مفيش منشورات دلوقتي</Text>
          </Center>
        ) : (
          <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 4 }} gap={6}>
            {items.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </SimpleGrid>
        )}
      </Container>
    </Box>
  );
};

export default Home;