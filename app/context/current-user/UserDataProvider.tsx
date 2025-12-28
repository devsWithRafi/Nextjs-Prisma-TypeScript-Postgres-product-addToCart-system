'use client';

import axios from 'axios';
import {
    createContext,
    Dispatch,
    ReactNode,
    SetStateAction,
    useContext,
    useEffect,
    useState,
} from 'react';

const User = {
    userId: 'cmjp9eugy000668tqcihx8jv2',
    email: 'rafi@gmail.com',
};

interface UserType {
    id: string;
    name: string;
    email: string;
    cart?: {
        id: string;
        userId: string;
        items?: {
            id: string;
            cartId: string;
            productId: string;
            quantity: number;
            product: {
                id: string;
                image: string;
                name: string;
                price: string;
                authorId: string;
                createdAt: string;
                updatedAt: string;
            };
        }[];
    };
}

interface UserContextType {
    currentUser: UserType | null;
    setCurrentUser: Dispatch<SetStateAction<UserType | null>>;
    fetchUser: () => void;
}

const UserContext = createContext<UserContextType | null>(null);

export const useCurrentUser = () => {
    const context = useContext(UserContext);
    if (!context) throw new Error('Current user not found!');
    return context;
};

const UserDataProvider = ({ children }: { children: ReactNode }) => {
    const [currentUser, setCurrentUser] = useState<UserType | null>(null);

    const fetchUser = async () => {
        try {
            const res = await axios.get(`/api/auth/find-user/${User.userId}`);
            const data = await res.data;
            const { password, ...userData } = data;
            setCurrentUser(userData);
        } catch (error) {
            console.log('Current user not found!', error);
        }
    };
    useEffect(() => {
        fetchUser();
    }, []);

    return (
        <UserContext.Provider
            value={{ currentUser, setCurrentUser, fetchUser }}
        >
            {children}
        </UserContext.Provider>
    );
};

export default UserDataProvider;
