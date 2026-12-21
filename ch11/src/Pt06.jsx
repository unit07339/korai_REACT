import axios from "axios";
import { useState } from "react";

function Pt06() {
    const [productResult, setProductResult] = useState(null);
    const handleProductTest = () => axios.get("http://localhost:8080/api/products", { params: { page: 1, rowCount: 70 } })
        .then(response => setProductResult({ status: response.status, data: response.data }))
        .catch(error => setProductResult({ error: error.response?.data ?? error.message }));

    const handleRegisterOnClick = async () => {
        const response = await axios.post(
            "http://localhost:8080/api/products",
            {
                productName: "123",
                quantity: "456",
                price: "789",
            });
        console.log(response);
    }

    const handleSearchOnClick = async () => {
        const response = await axios.get(
            "http://localhost:8080/api/products",
            {
                params: {
                    page: 1,
                    rowCount: 70,
                },
            }
        );
        console.log(response);

    }



    return <>
        <button onClick={handleRegisterOnClick}>등록</button>
        <button onClick={handleSearchOnClick}>?</button>
        <button onClick={handleProductTest}>상품 조회 테스트</button>
        <pre>{productResult && JSON.stringify(productResult, null, 2)}</pre>
    </>
}

export default Pt06;
