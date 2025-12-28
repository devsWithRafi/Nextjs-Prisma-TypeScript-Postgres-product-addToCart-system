'use client';
import axios from 'axios';
import Image from 'next/image';
import { ChangeEvent, FormEvent, useState } from 'react';

interface inputPropertyType {
    name: string;
    value: string | number;
    type?: string;
}

const CreateProduct = () => {
    const [productData, setProductData] = useState({
        image: '',
        name: '',
        price: '',
        authorId: '',
    });
    const [image, setImage] = useState<string | null>(null);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        if (name === 'image') setImage(value);
        setProductData({
            ...productData,
            [name]: value,
        });
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const payload = {
            ...productData,
            authorId: productData.authorId.trim().replaceAll(' ', ''),
            price: Number(productData.price),
        };

        const res = await axios.post('/api/auth/create-product', payload);
        const data = await res.data;
        console.log(data);
    };

    const inputProperty = ({ name, value }: inputPropertyType) => ({
        name,
        value,
        placeholder: name.toUpperCase(),
        onChange: handleChange,
        type: 'text',
        className: 'border p-2 outline-0 w-full',
    });

    return (
        <section className="w-screen h-screen flex items-center bg-gray-100 justify-center">
            <form
                onSubmit={handleSubmit}
                className="w-150 bg-white shadow-md p-5 flex flex-col gap-5"
            >
                {image && (
                    <Image
                        src={image}
                        alt=""
                        width={400}
                        height={250}
                        className="w-full border border-black h-80"
                    />
                )}
                <input
                    {...inputProperty({
                        name: 'image',
                        value: productData.image,
                    })}
                />
                <input
                    {...inputProperty({
                        name: 'name',
                        value: productData.name,
                    })}
                />
                <input
                    {...inputProperty({
                        name: 'price',
                        value: productData.price,
                    })}
                />
                <input
                    {...inputProperty({
                        name: 'authorId',
                        value: productData.authorId,
                    })}
                />
                <button type="submit" className="bg-black text-white p-3 mt-5">
                    Create user
                </button>
            </form>
        </section>
    );
};

export default CreateProduct;
