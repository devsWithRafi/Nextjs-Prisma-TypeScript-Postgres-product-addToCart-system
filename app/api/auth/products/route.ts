import { NextResponse } from 'next/server';
import { GetProducts } from '../../helper/GetProducts';

export async function GET() {
    const products = await GetProducts();
    return NextResponse.json(products);
}
