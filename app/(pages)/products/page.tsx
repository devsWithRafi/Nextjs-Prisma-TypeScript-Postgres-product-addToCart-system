'use client';
import { productFetchType, useProduct } from '@/app/context/ProductContext';
import ProductCard from '@/components/ProductCard';

const ProductPage = () => {
    const { products } = useProduct();

    return (
        <div className="w-screen h-screen grid grid-cols-3 gap-5 p-20 items-center justify-center bg-gray-100">
            {products?.map((item: productFetchType) => (
                <ProductCard key={item.id} product={item} />
            ))}
        </div>
    );
};

export default ProductPage;
