import prisma from '@/lib/prisma';

export async function FindAuthorAll() {
    const authors = await prisma.author.findMany();
    return authors;
}
export async function FindAuthor({ authorId }: { authorId: string }) {
    const author = await prisma.author.findUnique({
        where: {
            id: authorId,
        },
        include: {
            products: true,
        },
    });

    return author;
}
