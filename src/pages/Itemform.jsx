import { useEffect, useState } from "react";
import {
  Box,
  Container,
  Heading,
  Text,
  Input,
  Textarea,
  Button,
  Field,
  Fieldset,
  HStack,
  Image,
  Center,
  Spinner,
  Alert,
} from "@chakra-ui/react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import { imageUrl } from "../utils/Imageurl";

const ItemForm = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState("lost");
  const [location, setLocation] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState("active");
  const [image, setImage] = useState(null);
  const [existingImage, setExistingImage] = useState(null);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [alert, setAlert] = useState({ type: "", message: "" });

  useEffect(() => {
    if (!isEdit) return;
    api
      .get(`/items/${id}`)
      .then((res) => {
        const item = res.data.item;
        setTitle(item.title);
        setDescription(item.description);
        setType(item.type);
        setLocation(item.location);
        setPhone(item.phone);
        setStatus(item.status);
        setExistingImage(item.image);
      })
      .catch(() => setAlert({ type: "error", message: "تعذر تحميل بيانات المنشور" }))
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setAlert({ type: "", message: "" });

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("type", type);
    formData.append("location", location);
    formData.append("phone", phone);
    if (isEdit) formData.append("status", status);
    if (image) formData.append("image", image);
    // Laravel محتاج method spoofing عشان الـ multipart form-data تتبعت كـ PUT
    if (isEdit) formData.append("_method", "PUT");

    try {
      if (isEdit) {
        await api.post(`/items/${id}`, formData);
      } else {
        await api.post("/items", formData);
      }
      setAlert({
        type: "success",
        message: isEdit ? "تم تعديل المنشور ✅" : "تم نشر البلاغ ✅",
      });
      setTimeout(() => navigate(isEdit ? `/items/${id}` : "/my-items"), 650);
    } catch (err) {
      setAlert({
        type: "error",
        message: err?.response?.data?.message || "حصل خطأ، حاول تاني",
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Center minH="60vh">
        <Spinner size="lg" color="teal.500" />
      </Center>
    );
  }

  return (
    <Box bg="gray.50" minH="100vh" dir="rtl" py={10}>
      <Container maxW="640px">
        <Box bg="white" borderRadius="xl" borderWidth="1px" borderColor="gray.100" p={{ base: 6, md: 8 }}>
          <Heading size="lg" color="gray.800" mb={1}>
            {isEdit ? "تعديل المنشور" : "إضافة بلاغ جديد"}
          </Heading>
          <Text color="gray.500" mb={6}>
            {isEdit ? "عدّل البيانات وابعت التحديث" : "اكتب تفاصيل الحاجة اللي فقدتها أو لقيتها"}
          </Text>

          {alert.message && (
            <Alert.Root status={alert.type} mb={4}>
              <Alert.Indicator />
              <Alert.Title>{alert.message}</Alert.Title>
            </Alert.Root>
          )}

          <Box as="form" onSubmit={handleSubmit}>
            <Fieldset.Root size="md">
              <Fieldset.Content>
                <Field.Root>
                  <Field.Label color="gray.700">النوع</Field.Label>
                  <HStack gap={3}>
                    <Button
                      type="button"
                      flex={1}
                      variant={type === "lost" ? "solid" : "outline"}
                      colorScheme="red"
                      onClick={() => setType("lost")}
                    >
                      مفقود
                    </Button>
                    <Button
                      type="button"
                      flex={1}
                      variant={type === "found" ? "solid" : "outline"}
                      colorScheme="teal"
                      onClick={() => setType("found")}
                    >
                      موجود
                    </Button>
                  </HStack>
                </Field.Root>

                <Field.Root mt={4}>
                  <Field.Label color="gray.700">العنوان</Field.Label>
                  <Input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="مثال: محفظة جلد بني"
                    required
                  />
                </Field.Root>

                <Field.Root mt={4}>
                  <Field.Label color="gray.700">الوصف</Field.Label>
                  <Textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="اكتب أي تفاصيل ممكن تساعد في التعرف على الحاجة"
                    rows={4}
                    required
                  />
                </Field.Root>

                <Field.Root mt={4}>
                  <Field.Label color="gray.700">المكان</Field.Label>
                  <Input
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="فين اتفقدت / اتلقت"
                    required
                  />
                </Field.Root>

                <Field.Root mt={4}>
                  <Field.Label color="gray.700">رقم الهاتف</Field.Label>
                  <Input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0123456789"
                    required
                  />
                </Field.Root>

                {isEdit && (
                  <Field.Root mt={4}>
                    <Field.Label color="gray.700">الحالة</Field.Label>
                    <HStack gap={3}>
                      <Button
                        type="button"
                        flex={1}
                        variant={status === "active" ? "solid" : "outline"}
                        colorScheme="green"
                        onClick={() => setStatus("active")}
                      >
                        لسه شغال
                      </Button>
                      <Button
                        type="button"
                        flex={1}
                        variant={status === "solved" ? "solid" : "outline"}
                        colorScheme="gray"
                        onClick={() => setStatus("solved")}
                      >
                        اتحل
                      </Button>
                    </HStack>
                  </Field.Root>
                )}

                <Field.Root mt={4}>
                  <Field.Label color="gray.700">الصورة</Field.Label>
                  {existingImage && !image && (
                    <Image src={imageUrl(existingImage)} alt={title} maxH="150px" borderRadius="md" mb={2} />
                  )}
                  <Input
                    type="file"
                    accept="image/png,image/jpeg,image/jpg"
                    onChange={(e) => setImage(e.target.files?.[0] || null)}
                    p={1}
                  />
                </Field.Root>
              </Fieldset.Content>
            </Fieldset.Root>

            <Button
              type="submit"
              mt={6}
              w="full"
              bg="teal.600"
              color="white"
              _hover={{ bg: "teal.500" }}
              borderRadius="lg"
              disabled={saving}
            >
              {saving ? <Spinner size="sm" /> : isEdit ? "حفظ التعديلات" : "نشر البلاغ"}
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default ItemForm;