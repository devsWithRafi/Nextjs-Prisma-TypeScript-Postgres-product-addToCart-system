import { NextRequest, NextResponse } from 'next/server';
import { AddProductToCart } from '../../helper/AddProductToCart';

// const userId = 'cmjp9eugy000668tqcihx8jv2';
// const productId = 'cmjp9eenm000568tq89zzerl3';
// const quantity = 1

export async function POST(req: NextRequest) {
    const { userId, products } = await req.json();

    if (!userId || !products) {
        return NextResponse.json({
            error: 'User-Id and Products-id are required!',
        });
    }

    let results;
    for (let i = 0; i < products.length; i++) {
        const result = await AddProductToCart({
            userId,
            productId: products[i].id,
            quantity: products[i].quantity,
            productPrice: products[i].price,
        });

        results = result;
    }
    return NextResponse.json(results);
}
