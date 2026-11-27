import { FaFacebookMessenger, FaInstagram } from "react-icons/fa6";

const MESSENGER_URL = "https://www.facebook.com/profile.php?id=61593217570383";
const INSTAGRAM_URL = "https://www.instagram.com/velor_a2130/";

export const contactOptions = [
  {
    id: "messenger",
    label: "Messenger",
    description: "Facebook Page inquiries",
    icon: FaFacebookMessenger,
    href: MESSENGER_URL,
    hoverColor: "#0084FF",
  },
  {
    id: "instagram",
    label: "Instagram DM",
    description: "Instagram audience",
    icon: FaInstagram,
    href: INSTAGRAM_URL,
    hoverColor: "#E1306C",
  },
];
