import { connectDB } from "../../lib/db";
import Product from "../../model/Product";
import { NextResponse } from "next/server";

// GET all products
export async function GET() {
  await connectDB();
  const products = await Product.find();
  return NextResponse.json(products);
}

// POST new product
export async function POST(req) {
  await connectDB();
  const body = await req.json();
  const newProduct = await Product.create(body);
  return NextResponse.json(newProduct, { status: 201 });
}
