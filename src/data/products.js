import wirelessHeadphones from "../assets/wireless.webp"
import speaker from "../assets/speaker.jpg"
import stand from "../assets/stand.webp"
import watch from "../assets/smart-watch.jpg"
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 59.99,
    image: wirelessHeadphones,
    shortDescription: "High-quality wireless headphones",
    details: "Bluetooth 5.0, 30-hour battery life, noise cancellation."
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 199.99,
    image: watch,
    shortDescription: "Feature-packed smart watch",
    details: "Heart rate monitor, GPS tracking, water resistant."
  },
  {
    id: 3,
    name: "Portable Speaker",
    price: 39.99,
    image: speaker,
    shortDescription: "Compact Bluetooth speaker",
    details: "360° sound, waterproof IPX7, 12-hour playtime."
  },
  {
    id: 4,
    name: "Laptop Stand",
    price: 29.99,
    image: stand,
    shortDescription: "Ergonomic aluminum laptop stand",
    details: "Adjustable height, supports up to 17-inch laptops."
  }
];

export default products;