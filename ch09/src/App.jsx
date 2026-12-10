import ProductForm from "./components/ProductForm";
import "./app.css";
import Layout from "./components/Layout";
import Toolbar from "./components/Toolbar";
import ProductTable from "./components/ProductTable";
import { useState } from "react";

function App() {
    const ProductSample = [{
        id: 1,
        code: "P-001",
        name: "무선 마우스",
        category: "전자기기",
        price: 25000,
        stock: 120,
        regDate: "2026-11-02",
    },
    {
        id: 2,
        code: "P-002",
        name: "기계식 키보드",
        category: "전자기기",
        price: 89000,
        stock: 35,
        regDate: "2026-11-15",
    },
    {
        id: 3,
        code: "P-003",
        name: "A4 복사용지",
        category: "사무용품",
        price: 4500,
        stock: 500,
        regDate: "2026-11-20",
    },
    {
        id: 4,
        code: "P-004",
        name: "생수 2L(6입)",
        category: "식품",
        price: 6900,
        stock: 80,
        regDate: "2026-12-01",
    },
    ]

    const [obj, setObj] = useState({
        lastId: 4,
        objs: ProductSample
    });
    const [productForm, setProductForm] = useState({
        code: "",
        name: "",
        category: "",
        price: 0,
        stock: 0,
        regDate: "",
    });






    console.log(obj);


    return <Layout>
        <Toolbar obj={obj} setObj={setObj} productForm={productForm} setProductForm={setProductForm} />
        <ProductForm obj={obj} setObj={setObj} productForm={productForm} setProductForm={setProductForm} />
        <ProductTable obj={obj} setObj={setObj} productForm={productForm} setProductForm={setProductForm} />
    </Layout>;
}

export default App;