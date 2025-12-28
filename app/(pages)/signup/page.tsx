'use client';
import { createUserProps } from '@/app/api/helper/CreateUser';
import axios from 'axios';
import { ChangeEvent, FormEvent, useState } from 'react';

interface inputPropertyType {
    name: string;
    value: string;
}

const SignUp = () => {
    const [userData, setUserData] = useState<createUserProps>({
        name: '',
        email: '',
        password: '',
    });
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setUserData({
            ...userData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const res = await axios.post('/api/auth/create-user', userData);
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
                className="w-100 bg-white shadow-md p-5 flex flex-col gap-5"
            >
                <input
                    {...inputProperty({ name: 'name', value: userData.name })}
                />
                <input
                    {...inputProperty({ name: 'email', value: userData.email })}
                />
                <input
                    {...inputProperty({
                        name: 'password',
                        value: userData.password,
                    })}
                />
                <button type="submit" className="bg-black text-white p-3 mt-5">
                    Create user
                </button>
            </form>
        </section>
    );
};

export default SignUp;
