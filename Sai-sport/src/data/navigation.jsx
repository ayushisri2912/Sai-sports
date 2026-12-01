export const navigation = [
  {
    name: "Home",
    path: "/",
  },
  {
    name: "About Us",
    path: "/about",
    children: [
      { name: "Company Overview", path: "/about#overview" },
      { name: "Our Story", path: "/about#story" },
      { name: "Mission & Vision", path: "/about#vision" },
    ],
  },
  {
    name: "Overview",
    path: "/overview",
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
