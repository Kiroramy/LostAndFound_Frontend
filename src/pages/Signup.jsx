import  { useState, useContext } from "react";
import {
  Box,
  Flex,
  Heading,
  Text,
  Input,
  Button,
  Link,
  Stack,
  Center,
  Fieldset,
  Field,
  Separator,
  Image,
  Alert,
  Spinner,
} from "@chakra-ui/react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import AuthContext from "../context/AuthContext";

const SignupForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ type: "", message: "" });
  const navigate = useNavigate();
  const { signupUser } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAlert({ type: "", message: "" });

    signupUser({
      name,
      email,
      password,
      phone,
      address,
      city,
    })
      .then(() => {
        setAlert({ type: "success", message: "تم تسجيل الدخول بنجاح ✅" });
        setTimeout(() => navigate("/login"), 650);
      })
      .catch((err) => {
        setAlert({
          type: "error",
          message: err || "اسم المستخدم أو كلمة المرور غير صحيحة",
        });
      })
      .finally(() => setLoading(false));
  };

  return (
    <Flex
      minH="100vh"
      align="center"
      justify="center"
      bg="black"
      bgGradient="linear(to-br, #000000, #1a1a1a)"
      px={{ base: 4, sm: 8 }}
      py={{ base: 8, md: 12 }}
    >
      <Box
        as="form"
        onSubmit={handleSubmit}
        bg="rgba(255, 215, 0, 0.05)"
        backdropFilter="blur(12px)"
        borderRadius="2xl"
        boxShadow="0 0 25px rgba(255, 215, 0, 0.15)"
        border="1px solid rgba(255, 215, 0, 0.3)"
        p={{ base: 6, sm: 8, md: 10 }}
        w="full"
        maxW={{ base: "95%", sm: "md", lg: "lg" }}
        color="yellow.400"
        dir="rtl"
      >
        {/* ==== الشعار ==== */}
        <Center mb={6}>
          <Image
            src="/burger_taste_logo.png"
            alt="Burger Taste Logo"
            style={{ borderRadius: "15px", width: "50%", height: "50%" }}
          />
        </Center>

        {/* ==== العنوان ==== */}
        <Box textAlign="center" mb={8}>
          <Heading
            as="h1"
            fontSize={{ base: "2xl", sm: "3xl", md: "4xl" }}
            fontWeight="extrabold"
            mb={2}
            color="yellow.400"
          >
            إنشاء حساب جديد
          </Heading>
          <Text color="gray.400" fontSize={{ base: "sm", sm: "md" }}>
            انضم إلى Burger Taste وتمتع بتجربة فريدة 🍔
          </Text>
        </Box>
        {/* ==== التنبيه ==== */}
        {alert.message && (
          <Stack spacing={4} mb={4}>
            <Alert.Root status={alert.type}>
              <Alert.Indicator />
              <Alert.Title>{alert.message}</Alert.Title>
            </Alert.Root>
          </Stack>
        )}

        {/* ==== الحقول ==== */}
        <Stack spacing={6}>
          <Fieldset.Root size="md">
            <Fieldset.Legend color="yellow.400">
              بيانات المستخدم
            </Fieldset.Legend>
            <Fieldset.HelperText color="gray.400">
              جميع الحقول مطلوبة
            </Fieldset.HelperText>

            <Fieldset.Content mt={4}>
              {/* الاسم */}
              <Field.Root>
                <Field.Label color="yellow.300">الاسم الكامل</Field.Label>
                <Input
                  name="name"
                  placeholder="أدخل اسمك الكامل"
                  required
                  variant="filled"
                  bg="gray.800"
                  color="white"
                  _focus={{ borderColor: "yellow.400", bg: "gray.700" }}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </Field.Root>

              {/* البريد الإلكتروني */}
              <Field.Root mt={4}>
                <Field.Label color="yellow.300">البريد الإلكتروني</Field.Label>
                <Input
                  name="email"
                  type="email"
                  placeholder="example@email.com"
                  required
                  variant="filled"
                  bg="gray.800"
                  color="white"
                  _focus={{ borderColor: "yellow.400", bg: "gray.700" }}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </Field.Root>

              {/* كلمة المرور */}
              <Field.Root mt={4}>
                <Field.Label color="yellow.300">كلمة المرور</Field.Label>
                <Flex align="center" position="relative">
                  <Input
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    variant="filled"
                    bg="gray.800"
                    color="white"
                    _focus={{ borderColor: "yellow.400", bg: "gray.700" }}
                    pr="2.5rem"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <Box
                    position="absolute"
                    left="0.5rem"
                    cursor="pointer"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <FiEyeOff size={25} color="gray" />
                    ) : (
                      <FiEye size={25} color="gray" />
                    )}
                  </Box>
                </Flex>
              </Field.Root>

              {/* رقم الهاتف */}
              <Field.Root mt={4}>
                <Field.Label color="yellow.300">رقم الهاتف</Field.Label>
                <Input
                  name="phone"
                  type="tel"
                  placeholder="0123456789"
                  required
                  variant="filled"
                  bg="gray.800"
                  color="white"
                  _focus={{ borderColor: "yellow.400", bg: "gray.700" }}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </Field.Root>

              {/* المدينة */}
              <Field.Root mt={4}>
                <Field.Label color="yellow.300">المدينة</Field.Label>
                <Input
                  name="city"
                  placeholder="القاهرة - الجيزة - الإسكندرية ..."
                  required
                  variant="filled"
                  bg="gray.800"
                  color="white"
                  _focus={{ borderColor: "yellow.400", bg: "gray.700" }}
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </Field.Root>

              {/* العنوان */}
              <Field.Root mt={4}>
                <Field.Label color="yellow.300">العنوان</Field.Label>
                <Input
                  name="address"
                  placeholder="أدخل العنوان بالتفصيل"
                  required
                  variant="filled"
                  bg="gray.800"
                  color="white"
                  _focus={{ borderColor: "yellow.400", bg: "gray.700" }}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </Field.Root>
            </Fieldset.Content>
          </Fieldset.Root>

          {/* زر إنشاء الحساب */}
          <Button
            type="submit"
            w="full"
            py={5}
            bg="yellow.400"
            color="black"
            borderRadius="xl"
            fontSize={{ base: "md", sm: "lg" }}
            fontWeight="bold"
            _hover={{ bg: "yellow.300" }}
            transition="all 0.3s ease"
            disabled={loading}
          >
            {loading ? <Spinner size="sm" color="black" /> : "إنشاء الحساب"}
          </Button>
        </Stack>

        {/* ==== فاصل ==== */}
        <Center py={6} flexDir="row" gap={3}>
          <Separator borderColor="yellow.600" w="25%" />
          <Text color="gray.400" fontSize="sm" whiteSpace="nowrap">
            أو أنشئ الحساب عبر
          </Text>
          <Separator borderColor="yellow.600" w="25%" />
        </Center>

       
        {/* ==== رابط تسجيل الدخول ==== */}
        <Text
          fontSize={{ base: "sm", sm: "md" }}
          color="gray.300"
          pt={6}
          textAlign="center"
        >
          لديك حساب بالفعل؟{" "}
          <Link
            onClick={() => navigate("/login")}
            fontWeight="bold"
            color="yellow.400"
            _hover={{ textDecoration: "underline", color: "yellow.300" }}
          >
            تسجيل الدخول
          </Link>
        </Text>
      </Box>
    </Flex>
  );
};

export default SignupForm;