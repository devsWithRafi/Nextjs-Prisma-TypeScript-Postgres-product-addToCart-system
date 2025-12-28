'use client';

import { useCurrentUser } from '@/app/context/current-user/UserDataProvider';
import Link from 'next/link';

const Navber = () => {
    const { currentUser } = useCurrentUser();

    return (
        <section className="flex items-center justify-between gap-5 fixed top-0 left-0 right-0 px-20 p-5 bg-white shadow-md border-b border-gray-400">
            <div className="flex items-center gap-5 font-medium">
                <h1 className="bg-black text-white text-[10px] p-0.5 px-2">
                    {currentUser?.name}
                </h1>
                <Link href={'/'}>Home</Link>
                <Link href={'/products'}>Products</Link>
                <Link href={'/signup'}>SignUp</Link>
            </div>
            <div className="flex items-center gap-5 font-medium">
                <Link
                    href={'/cart'}
                    className="border border-gray-400 px-5 rounded-full"
                >
                    Cart:{' '}
                    <span className="ml-1">
                        {currentUser?.cart?.items?.length}
                    </span>
                </Link>
                <Link href={'/create-author'}>Create Author</Link>
                <Link href={'/create-product'}>Create Product</Link>
            </div>
        </section>
    );
};

export default Navber;
