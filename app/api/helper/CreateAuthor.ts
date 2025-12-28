import prisma from '@/lib/prisma';

export interface AuthorType {
    name: string;
    email: string;
}

export async function CreateAuthor({ name, email }: AuthorType) {
    const author = await prisma.author.create({
        data: {
            name,
            email,
        },
        include: {
            products: true,
        },
    });

    return author;
}
