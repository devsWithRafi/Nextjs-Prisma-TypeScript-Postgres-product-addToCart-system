'use client';
import { useCurrentUser } from '@/app/context/current-user/UserDataProvider';
import { productFetchType } from '@/app/context/ProductContext';
import axios from 'axios';
import Image from 'next/image';

interface productCardProps {
    product: productFetchType;
}
const ProductCard = ({ product }: productCardProps) => {
    const { currentUser } = useCurrentUser();
    const { fetchUser } = useCurrentUser()

    const addToCart = async (id: string) => {
        const productExist = currentUser?.cart?.items?.find(
            (item) => item.productId === id
        );
        if (productExist) {
            alert('Product already exist!');
            return;
        }
        if (!productExist) {
            const userId = currentUser?.id;
            const productId = id;
            const res = await axios.post('/api/auth/add-to-cart', {
                userId,
                productId,
            });
            fetchUser();
            const result = await res.data;
            console.log('add to cart successfull', result);
        }
    };

    return (
        <section className="bg-white shadow-md p-5 rounded-xl">
            <Image
                src={product.image}
                alt=""
                width={400}
                height={400}
                className="w-full aspect-square rounded-xl border border-black"
            />
            <h1 className="text-2xl font-semibold mt-2">
                {product.name?.slice(0, 20)}
            </h1>
            <p className="font-medium text-[15px] mt-2">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Doloremque et quo ad facilis at neque minima!
            </p>
            <h2 className="font-bold text-orange-400 text-3xl mt-2">
                ${product.price}
            </h2>
            <button
                onClick={() => addToCart(product.id)}
                className="bg-black w-full text-white p-2 mt-5"
            >
                Add to cart
            </button>
        </section>
    );
};

export default ProductCard;
