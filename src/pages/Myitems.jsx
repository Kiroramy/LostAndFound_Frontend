import { useEffect, useState } from "react";
import { Box, Container, Heading, Text, SimpleGrid, Center, Spinner, Button, HStack } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { FiPlus, FiEdit2, FiTrash2 } from "react-icons/fi";
import api from "../services/api";
import ItemCard from "../components/Itemcard";

const MyItems = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchItems = () => {
    setLoading(true);
    api
      .get("/my-items")
      .then((res) => setItems(res.data.items || []))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("متأكد إنك عايز تمسح المنشور ده؟")) return;
    try {
      await api.delete(`/items/${id}`);
      setItems((prev) => prev.filter((i) => i.id !== id));
    } catch {
      // ممكن تضيف toast هنا لو حابب
    }
  };

  return (
    <Box bg="gray.50" minH="100vh" dir="rtl">
      <Container maxW="1200px" py={10}>
        <HStack justify="space-between" align="start" mb={6} flexWrap="wrap" gap={4}>
          <Box>
            <Heading size="lg" color="gray.800">
              منشوراتي
            </Heading>
            <Text color="gray.500" mt={1}>
              البلاغات اللي نشرتها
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

        {loading ? (
          <Center py={20}>
            <Spinner size="lg" color="teal.500" />
          </Center>
        ) : items.length === 0 ? (
          <Center py={20} flexDir="column" color="gray.400" gap={3}>
            <Text fontSize="lg">لسه مفيش منشورات ليك</Text>
            <Button as={RouterLink} to="/items/new" variant="outline" colorScheme="teal">
              انشر أول بلاغ
            </Button>
          </Center>
        ) : (
          <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 4 }} gap={6}>
            {items.map((item) => (
              <ItemCard
                key={item.id}
                item={item}
                actions={
                  <HStack gap={2}>
                    <Button
                      as={RouterLink}
                      to={`/items/${item.id}/edit`}
                      size="sm"
                      flex={1}
                      variant="outline"
                      colorScheme="teal"
                    >
                      <FiEdit2 /> تعديل
                    </Button>
                    <Button
                      size="sm"
                      flex={1}
                      variant="outline"
                      colorScheme="red"
                      onClick={() => handleDelete(item.id)}
                    >
                      <FiTrash2 /> حذف
                    </Button>
                  </HStack>
                }
              />
            ))}
          </SimpleGrid>
        )}
      </Container>
    </Box>
  );
};

export default MyItems;