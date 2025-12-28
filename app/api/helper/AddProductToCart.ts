import prisma from '@/lib/prisma';

interface AddProductToCartProps {
    userId: string;
    productId: string;
    productPrice: number;
    quantity: number;
}

export async function AddProductToCart({
    userId,
    productId,
    quantity,
    productPrice,
}: AddProductToCartProps) {
    const cart = await prisma.cart.findUnique({
        where: { userId },
    });
    if (!cart) return 'Cart not found';

    // existingItem
    const existingItem = await prisma.cartItem.findUnique({
        where: {
            cartId_productId: {
                cartId: cart.id,
                productId,
            },
        },
    });

    if (existingItem) {
        const updateCartItem = await prisma.cartItem.update({
            where: {
                cartId_productId: {
                    cartId: cart.id,
                    productId,
                },
            },
            data: {
                quantity: quantity,
                product: {
                    update: {
                        price: productPrice,
                    },
                },
            },
        });
        return updateCartItem;
    }

    return await prisma.cartItem.create({
        data: {
            cartId: cart.id,
            productId,
            quantity: 1,
        },
    });
}
