import React, { useContext, useEffect, useState } from "react";
import {
  Box,
  Container,
  Heading,
  Text,
  Badge,
  Button,
  HStack,
  VStack,
  Spinner,
  Center,
  Image,
} from "@chakra-ui/react";
import { useParams, useNavigate, Link as RouterLink } from "react-router-dom";
import { FiMapPin, FiPhone, FiArrowRight, FiEdit2, FiTrash2 } from "react-icons/fi";
import api from "../services/api.js";
import { imageUrl } from "../utils/Imageurl.jsx";
import AuthContext from "../context/AuthContext";

const ItemDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext) || {};
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showPhone, setShowPhone] = useState(false);

  useEffect(() => {
    setLoading(true);
    api
      .get(`/items/${id}`)
      .then((res) => setItem(res.data.item))
      .catch(() => setItem(null))
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("متأكد إنك عايز تمسح المنشور ده؟")) return;
    try {
      await api.delete(`/items/${id}`);
      navigate("/my-items");
    } catch {
      // ممكن تضيف toast هنا لو حابب
    }
  };

  if (loading) {
    return (
      <Center minH="60vh">
        <Spinner size="lg" color="teal.500" />
      </Center>
    );
  }

  if (!item) {
    return (
      <Center minH="60vh" flexDir="column" gap={4}>
        <Text color="gray.500">المنشور مش موجود</Text>
        <Button as={RouterLink} to="/">
          الرجوع للرئيسية
        </Button>
      </Center>
    );
  }

  const isOwner = user && item.user && user.id === item.user.id;

  return (
    <Box bg="gray.50" minH="100vh" dir="rtl">
      <Container maxW="800px" py={10}>
        <Button variant="ghost" onClick={() => navigate(-1)} mb={4} color="gray.600">
          <FiArrowRight /> رجوع
        </Button>

        <Box bg="white" borderRadius="xl" overflow="hidden" borderWidth="1px" borderColor="gray.100">
          <Box h="320px" bg="gray.100">
            {item.image ? (
              <Image src={imageUrl(item.image)} alt={item.title} w="full" h="full" objectFit="cover" />
            ) : (
              <Center h="full" color="gray.400">
                مفيش صورة
              </Center>
            )}
          </Box>

          <Box p={{ base: 5, md: 8 }}>
            <HStack mb={3} gap={2}>
              <Badge colorScheme={item.type === "lost" ? "red" : "teal"} fontSize="sm">
                {item.type === "lost" ? "مفقود" : "موجود"}
              </Badge>
              <Badge colorScheme={item.status === "solved" ? "gray" : "green"} fontSize="sm">
                {item.status === "solved" ? "تم الحل" : "لسه شغال"}
              </Badge>
            </HStack>

            <Heading size="lg" color="gray.800" mb={2}>
              {item.title}
            </Heading>
            <Text color="gray.600" whiteSpace="pre-line" mb={6}>
              {item.description}
            </Text>

            <VStack align="stretch" gap={3} mb={6}>
              <HStack color="gray.700">
                <FiMapPin />
                <Text>{item.location}</Text>
              </HStack>
              <HStack color="gray.700">
                <FiPhone />
                <Text>{showPhone ? item.phone : "••••••••••"}</Text>
                {!showPhone && (
                  <Button size="xs" variant="plain" color="teal.600" onClick={() => setShowPhone(true)}>
                    إظهار الرقم
                  </Button>
                )}
              </HStack>
            </VStack>

            {isOwner && (
              <HStack gap={3} pt={4} borderTop="1px solid" borderColor="gray.100">
                <Button as={RouterLink} to={`/items/${item.id}/edit`} variant="outline" colorScheme="teal">
                  <FiEdit2 /> تعديل
                </Button>
                <Button colorScheme="red" variant="outline" onClick={handleDelete}>
                  <FiTrash2 /> حذف
                </Button>
              </HStack>
            )}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default ItemDetails;