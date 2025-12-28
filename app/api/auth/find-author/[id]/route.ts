import { FindAuthor } from '@/app/api/helper/FindAuthor';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(
    req: NextRequest,
    { params }: { params: { id: string } }
) {
    const { id } = await params;
    if (!id) return NextResponse.json({ error: 'Author id not found!', authorId: id });
    const author = await FindAuthor({ authorId: id });
    return NextResponse.json(author);
}
