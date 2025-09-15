// app/api/products/route.js
import { NextResponse } from "next/server";

export async function GET() {
  const products = [
    {
      id: 1,
      title: "Choco Pralines",
      price: 15.0,
      image: "/assets/images/coco.png",
      description: "Rich chocolate pralines with layered cream and cocoa base."
    },
    {
      id: 2,
      title: "Crunch Pralines",
      price: 33.0,
      image: "/assets/images/coco.png",
      description: "Crunchy nut pralines with caramel glaze."
    },
    {
      id: 3,
      title: "Blueberry Cream",
      price: 30.0,
      image: "/assets/images/coco.png",
      description: "Fresh blueberries with creamy custard base."
    },
    {
      id: 4,
      title: "Vanilla Delight",
      price: 25.0,
      image: "/assets/images/coco.png",
      description: "Classic vanilla cream dessert topped with almonds."
    },
    {
      id: 5,
      title: "Mango Tart",
      price: 28.0,
      image: "/assets/images/coco.png",
      description: "Sweet mango tart with crispy crust."
    },
    {
      id: 6,
      title: "Strawberry Mousse",
      price: 22.0,
      image: "/assets/images/coco.png",
      description: "Light strawberry mousse with whipped cream."
    },
    {
      id: 7,
      title: "Caramel Pudding",
      price: 20.0,
      image: "/assets/images/coco.png",
      description: "Soft caramel pudding with creamy topping."
    },
    {
      id: 8,
      title: "Lemon Cheesecake",
      price: 27.0,
      image: "/assets/images/coco.png",
      description: "Zesty lemon cheesecake with biscuit crust."
    }
  ];

  return NextResponse.json(products);
}
