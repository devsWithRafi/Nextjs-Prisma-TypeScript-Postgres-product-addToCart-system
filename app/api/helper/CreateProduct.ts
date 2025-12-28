import prisma from '@/lib/prisma';

export interface ProductType {
    image: string;
    name: string;
    price: number;
    authorId: string;
}

export async function CreateProduct({ image, name, price, authorId }: ProductType) {
    const product = await prisma.product.create({
        data: {
            image,
            name,
            price,
            authorId,
        },
        include: {
            author: true,
        },
    });

    return product;
}
