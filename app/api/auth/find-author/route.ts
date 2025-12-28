import { NextResponse } from 'next/server';
import { FindAuthorAll } from '../../helper/FindAuthor';

export async function GET() {
    const authors = await FindAuthorAll();
    return NextResponse.json(authors);
}
