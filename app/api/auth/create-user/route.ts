import { NextRequest, NextResponse } from 'next/server';
import { CreateUser } from '../../helper/CreateUser';

export async function POST(req: NextRequest) {
    const { name, email, password } = await req.json();

    if (!name || !email || !password) {
        return NextResponse.json({ error: 'All feilds are required!' });
    }

    const user = await CreateUser({ name, email, password });

    return NextResponse.json(
        {
            User: user,
        },
        { status: 200 }
    );
}
