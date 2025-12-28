'use client';
import { useCurrentUser } from '@/app/context/current-user/UserDataProvider';
import axios from 'axios';
import Image from 'next/image';
import { useEffect, useState } from 'react';

const CartPage = () => {
    const { currentUser, setCurrentUser } = useCurrentUser();
    const [userClicking, setUserClicking] = useState<boolean>(false);

    const handelIncrimentQantity = (id: string) => {
        if (!currentUser) return;

        setUserClicking(true);

        setCurrentUser({
            ...currentUser,
            cart: {
                ...currentUser?.cart,
                items: currentUser?.cart?.items?.map((item) =>
                    item.productId === id
                        ? {
                              ...item,
                              quantity: item.quantity + 1,
                          }
                        : item
                ),
            },
        });
    };
    const handelDicrimentQantity = (id: string) => {
        if (!currentUser) return;

        setUserClicking(true);

        setCurrentUser({
            ...currentUser,
            cart: {
                ...currentUser?.cart,
                items: currentUser?.cart?.items?.map((item) =>
                    item.productId === id
                        ? {
                              ...item,
                              quantity:
                                  item.quantity === 1 ? 1 : item.quantity - 1,
                          }
                        : item
                ),
            },
        });
    };

    useEffect(() => {
        console.log('user active?:', userClicking);
        setTimeout(() => {
            setUserClicking(false);
        }, 1000);

        const userId = currentUser?.id;
        const products = currentUser?.cart?.items?.filter(
            (item) =>
                item.quantity > 1 && {
                    productId: item.productId,
                    quantity: item.quantity,
                    price: item.product.price,
                }
        );

        // send data
        const fetch = async () => {
            if (!products) return;

            const payloadProduct = products.map((item) => ({
                id: item.productId,
                quantity: item.quantity,
                price: item.product.price,
            }));
            const res = await axios.post('/api/auth/add-product', {
                userId,
                products: payloadProduct,
            });
            const data = await res.data;
            console.log(data);
        };
        if (!userClicking && userId && products) {
            setTimeout(() => {
                fetch();
            }, 2000);
        }
    }, [userClicking]);

    return (
        <section className="flex flex-col items-center w-screen min-h-screen bg-gray-100 pt-30 gap-5">
            {currentUser?.cart?.items?.map((item, index) => (
                <div
                    key={index}
                    className="bg-white shadow-md p-5 flex gap-5 rounded-3xl w-150"
                >
                    <div className="min-w-40 max-w-40 overflow-hidden aspect-square">
                        <Image
                            src={item.product.image}
                            alt=""
                            width={500}
                            height={500}
                            className="w-full h-full"
                        />
                    </div>
                    <div className=" flex-col flex gap-4 w-full">
                        <h1 className="text-2xl font-medium">
                            {item.product.name}
                        </h1>
                        <h2 className="text-xl font-bold text-orange-400">
                            ${item.product.price}
                        </h2>
                        {/* qantity */}
                        <div className="bg-black text-white p-1 px-5 text-center w-full flex items-center justify-center gap-10">
                            <button
                                onClick={() =>
                                    handelDicrimentQantity(item.product.id)
                                }
                                className="cursor-pointer bg-gray-800 px-5 rounded-full"
                            >
                                -
                            </button>
                            <div> Qantity: {item.quantity}</div>
                            <button
                                onClick={() =>
                                    handelIncrimentQantity(item.product.id)
                                }
                                className="cursor-pointer bg-gray-800 px-5 rounded-full"
                            >
                                +
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </section>
    );
};

export default CartPage;
