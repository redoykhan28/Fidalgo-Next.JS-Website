// app/api/products/route.js
import { NextResponse } from "next/server";

const products = [
  {
    id: 1,
    slug: "choco-pralines",
    title: "Choco Pralines",
    price: 15.0,
    image: "/assets/images/choco_pralines.png",
    description: "Rich dark chocolate pralines with glossy coating and gold flakes. A true indulgence for chocolate lovers.",
    category: "Pralines",
  },
  {
    id: 2,
    slug: "crunch-pralines",
    title: "Crunch Pralines",
    price: 33.0,
    image: "/assets/images/crunch_pralines.png",
    description: "Crunchy hazelnut pralines with a deep caramel glaze and crushed nut topping. Irresistibly textured.",
    category: "Pralines",
  },
  {
    id: 3,
    slug: "blueberry-cream",
    title: "Blueberry Cream",
    price: 30.0,
    image: "/assets/images/blueberry_cream.png",
    description: "Fresh blueberries nestled on a silky custard cream base. Light, elegant, and refreshing.",
    category: "Cream Desserts",
  },
  {
    id: 4,
    slug: "vanilla-delight",
    title: "Vanilla Delight",
    price: 25.0,
    image: "/assets/images/vanilla_delight.png",
    description: "Classic vanilla panna cotta topped with toasted almonds and a warm honey drizzle.",
    category: "Cream Desserts",
  },
  {
    id: 5,
    slug: "mango-tart",
    title: "Mango Tart",
    price: 28.0,
    image: "/assets/images/mango_tart.png",
    description: "Vibrant mango slices fanned over a crispy golden pastry crust, glazed to a perfect shine.",
    category: "Tarts",
  },
  {
    id: 6,
    slug: "strawberry-mousse",
    title: "Strawberry Mousse",
    price: 22.0,
    image: "/assets/images/strawberry_mousse.png",
    description: "Light and airy strawberry mousse topped with fresh berries and a cloud of whipped cream.",
    category: "Mousses",
  },
  {
    id: 7,
    slug: "caramel-pudding",
    title: "Caramel Pudding",
    price: 20.0,
    image: "/assets/images/h6-gallery-img3-768x767.jpg",
    description: "Silky smooth caramel flan with a rich golden caramel sauce. A timeless patisserie classic.",
    category: "Puddings",
  },
  {
    id: 8,
    slug: "lemon-cheesecake",
    title: "Lemon Cheesecake",
    price: 27.0,
    image: "/assets/images/h6-gallery-img5-768x767.jpg",
    description: "Zesty lemon cheesecake on a buttery biscuit crust, garnished with candied lemon and fresh zest.",
    category: "Cakes",
  },
];

export const allProducts = products;

export async function GET() {
  return NextResponse.json(products);
}
