import prisma from '@/lib/prisma';

export interface createUserProps {
    name: string;
    email: string;
    password: string;
}

export async function CreateUser({ name, email, password }: createUserProps) {
    const user = await prisma.user.create({
        data: {
            name,
            email,
            password,
            cart: {
                create: {},
            },
        },
        include: {
            cart: true,
        },
    });

    return user;
}
