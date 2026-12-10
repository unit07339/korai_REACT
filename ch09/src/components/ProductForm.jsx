import { useState } from "react";
import "./ProductForm.css";


function ProductForm({ obj, setObj, productForm, setProductForm }) {

    const handleOnChange = (e) =>
        setProductForm({
            ...productForm,
            [e.target.name]: e.target.value,
        });

    return <form>
        <label>
            <b>상품코드</b>
            <input type="text" value={productForm.code} name="code" onChange={handleOnChange} />
        </label>
        <label>
            <b>상품명</b>
            <input type="text" name="name" value={productForm.name} onChange={handleOnChange} />
        </label>
        <label>
            <b>분류*</b>
            <select name="category" value={productForm.category} onChange={handleOnChange}>
                <option value="전자기기">전자기기</option>
                <option value="사무용품">사무용품</option>
                <option value="식품">식품</option>
                <option value="생활용품">생활용품</option>
            </select>
        </label>
        <label>
            <b>단가</b>
            <input type="text" name="price" value={productForm.price} onChange={handleOnChange} />
        </label>
        <label>
            <b>재고</b>
            <input type="text" name="stock" value={productForm.stock} onChange={handleOnChange} />
        </label>
        <label>
            <b>등록일</b>
            <input type="date" name="regDate" value={productForm.regDate} onChange={handleOnChange} />
        </label>
    </form>
}

export default ProductForm;