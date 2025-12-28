import { NextRequest, NextResponse } from 'next/server';
import { CreateProduct } from '../../helper/CreateProduct';

export async function POST(req: NextRequest) {
    const { image, name, price, authorId } = await req.json();

    if (!name || !price) {
        return NextResponse.json({
            error: 'Products detials are required!',
        });
    }

    const product = await CreateProduct({
        image,
        name,
        price,
        authorId,
    });

    return NextResponse.json({
        product,
    });
}
