'use client';
import { AuthorType } from '@/app/api/helper/CreateAuthor';
import axios from 'axios';
import { ChangeEvent, FormEvent, useState } from 'react';

interface inputPropertyType {
    name: string;
    value: string;
}

const CreateAuthor = () => {
    const [author, setAuthor] = useState<AuthorType>({
        name: '',
        email: '',
    });
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setAuthor({
            ...author,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const res = await axios.post('/api/auth/create-author', author);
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
                    {...inputProperty({ name: 'name', value: author.name })}
                />
                <input
                    {...inputProperty({ name: 'email', value: author.email })}
                />
                <button type="submit" className="bg-black text-white p-3 mt-5">
                    Create Author
                </button>
            </form>
        </section>
    );
};

export default CreateAuthor;
