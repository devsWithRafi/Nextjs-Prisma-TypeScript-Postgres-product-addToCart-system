import prisma from '@/lib/prisma';

export async function FindAllUser() {
    const users = await prisma.user.findMany();
    return users;
}

export async function FindUser({ userId }: { userId: string }) {
    const user = await prisma.user.findUnique({
        where: {
            id: userId,
        },
        include: {
            cart: {
                include: {
                    items: {
                        include: {
                            product: true,
                        },
                    },
                },
            },
        },
    });
    return user;
}
