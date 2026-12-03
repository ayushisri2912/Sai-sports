export const navigation = [
  {
    name: "Home",
    path: "/",
  },
  {
    name: "About Us",
    path: "/about",
    children: [
      { name: "Our Story", path: "/about/our-story" },
      { name: "Director's Message", path: "/about/directors-message" },
      { name: "Mission & Vision", path: "/about/mission-vision" },
    ],
  },
  {
    name: "Products",
    path: "/products",
  },
  {
    name: "Clients",
    path: "/clients",
  },
  {
    name: "Blog",
    path: "/blog",
  },
  {
    name: "Career",
    path: "/career",
  },
  {
    name: "Contact Us",
    path: "/contact",
  },
];
