import { useState } from "react";

// input 창에 입력하고 확인 버튼 누르면 아래에 뜨기 

function MultiInputSample2() {

    const [inputValues, setInputValues] = useState({
        productName: "",
        quantity: "",
        price: "",
    })


    const [product, setProduct] = useState({
        productName: "",
        quantity: "",
        price: "",
    });

    const handleOnChange = (e) => {
        const { name, value } = e.target;

        setInputValues({
            ...inputValues,
            [name]: value,
        });
    }

    const handleOnClick = () => {
        if (!inputValues.productName.trim() || !inputValues.quantity.trim() || !inputValues.price.trim()) {
            alert("모든 input을 입력하세요.");
            return; // 밑 코드 실행 안되게 하려고
        }
        setProduct(inputValues);
        setInputValues({
            productName: "",
            quantity: "",
            price: "",
        });
    }

    return <>
        <input type="text" name="productName" value={inputValues.productName} placeholder="productName" onChange={handleOnChange} />
        <input type="text" name="quantity" value={inputValues.quantity} placeholder="quantity" onChange={handleOnChange} />
        <input type="text" name="price" value={inputValues.price} placeholder="price" onChange={handleOnChange} />

        <button onClick={handleOnClick}>확인</button>

        <h1>품명: {product.productName}</h1>
        <h1>수량: {product.quantity}</h1>
        <h1>가격: {product.price}</h1>
    </>
}

export default MultiInputSample2;