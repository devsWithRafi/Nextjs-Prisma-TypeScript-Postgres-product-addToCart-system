import prisma from '@/lib/prisma';

export async function GetProducts() {
    const products = await prisma.product.findMany();
    return products;
}

export async function FindProduct({ productId }: { productId: string }) {
    const product = await prisma.product.findUnique({
        where: { id: productId },
        include: {
            author: true,
        },
    });

    return product;
}
