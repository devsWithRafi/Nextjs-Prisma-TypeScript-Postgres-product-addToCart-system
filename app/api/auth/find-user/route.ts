import { NextResponse } from 'next/server';
import { FindAllUser } from '../../helper/FindUser';

export async function GET() {
    const user = await FindAllUser();
    return NextResponse.json(user);
}
