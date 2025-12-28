import { NextRequest, NextResponse } from 'next/server';
import { AddProductToCart } from '../../helper/AddProductToCart';

export async function POST(req: NextRequest) {
    const { userId, productId } = await req.json();

    if (!userId || !productId) {
        return NextResponse.json({
            error: 'Product is and users is is required!',
            userId, productId
        });
    }

    const quantity = 1;

    const result = await AddProductToCart({ userId, productId, quantity });

    return NextResponse.json(result);
}
