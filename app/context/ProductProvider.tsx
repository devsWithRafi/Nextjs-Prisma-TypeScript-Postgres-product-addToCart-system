'use client'

import { ReactNode } from "react"
import ProductDataProvider from "./ProductContext"

const ProductProvider = ({children}:{children: ReactNode}) => {
  return (
    <ProductDataProvider>
        {children}
    </ProductDataProvider>
  )
}

export default ProductProvider