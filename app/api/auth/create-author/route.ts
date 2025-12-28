import { NextRequest, NextResponse } from 'next/server';
import { CreateAuthor } from '../../helper/CreateAuthor';

export async function POST(req: NextRequest) {
    const { name, email } = await req.json();
    if (!name || !email) {
        return NextResponse.json({ error: 'All feilds are required!' });
    }

    const author = await CreateAuthor({ name, email });

    return NextResponse.json({
        author,
    });
}
