import { FindProduct } from '@/app/api/helper/GetProducts';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(
    req: NextRequest,
    { params }: { params: { id: string } }
) {
    const { id } = await params;
    if (!id) return NextResponse.json({ error: 'Product id not found!' });

    const product = await FindProduct({ productId: id });

    return NextResponse.json(product);
}
