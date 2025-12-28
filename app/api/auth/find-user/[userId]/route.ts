import { FindUser } from '@/app/api/helper/FindUser';
import { NextRequest, NextResponse } from 'next/server';

interface paramsProps {
    params: {
        userId: string;
    };
}

export async function GET(req: NextRequest, { params }: paramsProps) {
    const { userId } = await params;

    if (!userId) {
        return NextResponse.json({ error: 'Users Id is required!' });
    }

    const user = await FindUser({ userId });

    return NextResponse.json(user);
}
