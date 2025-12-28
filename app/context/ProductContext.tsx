'use client';

import axios from 'axios';
import {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState,
} from 'react';

export interface productFetchType {
    id: string;
    image: string;
    name: string;
    price: number;
    authorId: string;
    createdAt: string;
    updatedAt: string;
}

interface ProductContextType {
    products: productFetchType[];
    fetchProduct: () => void;
}

// context
const ProductContext = createContext<ProductContextType | null>(null);

// user context
export const useProduct = () => {
    const context = useContext(ProductContext);
    if (!context) throw new Error('Product Context is empty!');

    return context;
};

// provider
const ProductDataProvider = ({ children }: { children: ReactNode }) => {
    const [products, setProducts] = useState<productFetchType[]>([]);

    const fetchProduct = async () => {
        try {
            const res = await axios.get('/api/auth/products');
            const data = await res.data;
            setProducts(data);
        } catch (error) {
            console.log('Fetch Error:', error);
        }
    };
    useEffect(() => {
        fetchProduct();
    }, []);

    return (
        <ProductContext.Provider value={{ products, fetchProduct }}>
            {children}
        </ProductContext.Provider>
    );
};

export default ProductDataProvider;
