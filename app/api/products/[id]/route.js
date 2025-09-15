import { NextResponse } from "next/server";

// Example products data
const products = [
  { id: 1, title: "Choco Pralines", price: 15.0, image: "/assets/images/coco.png", description: "Morbi tempus iaculis urna id volutpat lacus laoreet non curabitur. Ac turpis egestas mae cenas est pharetra. Nunc faucibus a pellentesque sit amet porttitor eget. At in tellus integer feugiat scelerisque varius morbi sunt in culpa qui." },
  { id: 2, title: "Crunch Pralines", price: 33.0, image: "/assets/images/coco.png", description: "Morbi tempus iaculis urna id volutpat lacus laoreet non curabitur. Ac turpis egestas mae cenas est pharetra. Nunc faucibus a pellentesque sit amet porttitor eget. At in tellus integer feugiat scelerisque varius morbi sunt in culpa qui." },
  { id: 3, title: "Blueberry Cream", price: 30.0, image: "/assets/images/coco.png", description: "Morbi tempus iaculis urna id volutpat lacus laoreet non curabitur. Ac turpis egestas mae cenas est pharetra. Nunc faucibus a pellentesque sit amet porttitor eget. At in tellus integer feugiat scelerisque varius morbi sunt in culpa qui.." },
  { id: 4, title: "Vanilla Delight", price: 25.0, image: "/assets/images/coco.png", description: "Morbi tempus iaculis urna id volutpat lacus laoreet non curabitur. Ac turpis egestas mae cenas est pharetra. Nunc faucibus a pellentesque sit amet porttitor eget. At in tellus integer feugiat scelerisque varius morbi sunt in culpa qui." },
  { id: 5, title: "Mango Tart", price: 28.0, image: "/assets/images/coco.png", description: "Morbi tempus iaculis urna id volutpat lacus laoreet non curabitur. Ac turpis egestas mae cenas est pharetra. Nunc faucibus a pellentesque sit amet porttitor eget. At in tellus integer feugiat scelerisque varius morbi sunt in culpa qui." },
  { id: 6, title: "Strawberry Mousse", price: 22.0, image: "/assets/images/coco.png", description: "Morbi tempus iaculis urna id volutpat lacus laoreet non curabitur. Ac turpis egestas mae cenas est pharetra. Nunc faucibus a pellentesque sit amet porttitor eget. At in tellus integer feugiat scelerisque varius morbi sunt in culpa qui." },
  { id: 7, title: "Caramel Pudding", price: 20.0, image: "/assets/images/coco.png", description: "Morbi tempus iaculis urna id volutpat lacus laoreet non curabitur. Ac turpis egestas mae cenas est pharetra. Nunc faucibus a pellentesque sit amet porttitor eget. At in tellus integer feugiat scelerisque varius morbi sunt in culpa qui." },
  { id: 8, title: "Lemon Cheesecake", price: 27.0, image: "/assets/images/coco.png", description: "Morbi tempus iaculis urna id volutpat lacus laoreet non curabitur. Ac turpis egestas mae cenas est pharetra. Nunc faucibus a pellentesque sit amet porttitor eget. At in tellus integer feugiat scelerisque varius morbi sunt in culpa qui." }
];

export async function GET(req, { params }) {
  const { id } = params; // get dynamic ID from URL

  // Convert id to number if needed
  const productId = parseInt(id, 10);

  const product = products.find(p => p.id === productId);

  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  return NextResponse.json(product);
}
