import {
  Box,
  Flex,
  HStack,
  Heading,
  Link,
  Spacer,
  IconButton,
  Drawer,
  Portal,
  CloseButton,
  useDisclosure,
} from "@chakra-ui/react";
import { FiMenu } from "react-icons/fi";
import { Link as RouterLink } from "react-router-dom";
import Cookies from "js-cookie";
import { useContext } from "react";
import AuthContext from "../context/AuthContext";



const Navbar = () => {
  const {user} = useContext(AuthContext);
const navLinks = [
  { label: "الرئيسية", to: "/" },

  ...(user
    ? [{ label: "تسجيل خروج", to: "/logout" }]
    : [{ label: "تسجيل دخول", to: "/login" }]),

  ...(user
    ? [{ label: "حساب", to: "/account" }]
    : []),
];
  const { open, onOpen, onClose } = useDisclosure();

  return (
    <Box
      as="nav"
      bg="white"
      borderBottom="1px solid"
      borderColor="gray.100"
      px={{ base: 4, md: 8 }}
      py={4}
      position="sticky"
      top={0}
      zIndex="banner"
      dir="rtl"
    >
      <Flex align="center" maxW="1200px" mx="auto">
        <Heading
          as={RouterLink}
          to="/"
          size="md"
          fontWeight="extrabold"
          color="teal.600"
          letterSpacing="tight"
          _hover={{ color: "teal.500" }}
        >
          Lost<Box as="span" color="amber.500">And</Box>Found
        </Heading>

        <Spacer />

        {/* روابط سطح المكتب */}
        <HStack spacing={8} display={{ base: "none", md: "flex" }}>
          {navLinks.map((link) => (
            <Link
              key={link.to}
              as={RouterLink}
              to={link.to}
              fontWeight="medium"
              color="gray.700"
              position="relative"
              _hover={{ color: "teal.600", textDecoration: "none" }}
            >
              {link.label}
            </Link>
          ))}
        </HStack>

        {/* زرار المنيو للموبايل */}
        <IconButton
          aria-label="فتح القائمة"
          variant="ghost"
          display={{ base: "flex", md: "none" }}
          onClick={onOpen}
        >
          <FiMenu size={22} />
        </IconButton>
      </Flex>

      {/* Drawer للموبايل */}
      <Drawer.Root open={open} onOpenChange={(e) => (e.open ? onOpen() : onClose())} placement="end">
        <Portal>
          <Drawer.Backdrop />
          <Drawer.Positioner>
            <Drawer.Content dir="rtl">
              <Drawer.Header>
                <Drawer.Title color="teal.600">القائمة</Drawer.Title>
                <Drawer.CloseTrigger asChild>
                  <CloseButton position="absolute" left={2} top={2} />
                </Drawer.CloseTrigger>
              </Drawer.Header>
              <Drawer.Body>
                <HStack spacing={4} flexDir="column" align="stretch">
                  {navLinks.map((link) => (
                    <Link
                      key={link.to}
                      as={RouterLink}
                      to={link.to}
                      onClick={onClose}
                      fontWeight="medium"
                      color="gray.700"
                      py={2}
                      _hover={{ color: "teal.600", textDecoration: "none" }}
                    >
                      {link.label}
                    </Link>
                  ))}
                </HStack>
              </Drawer.Body>
            </Drawer.Content>
          </Drawer.Positioner>
        </Portal>
      </Drawer.Root>
    </Box>
  );
};

export default Navbar;