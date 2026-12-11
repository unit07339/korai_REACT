import { useState } from "react";
import "./app.css";
import ProductTable from "./components/ProductTable";

function App() {
    const CATEGORIES = [ // 상수라서 대문자로 정의
        {
            id: 1,
            name: "전자기기",
        },
        {
            id: 2,
            name: "사무용품",
        },
        {
            id: 3,
            name: "식품",
        },
        {
            id: 4,
            name: "생활용품",
        },
    ]

    const [productObj, setProductObj] = useState({
        lastId: 0,
        products: [
            {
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
        ],
    });

    const [searchInput, setSearchInput] = useState("");
    const [keyword, setKeyword] = useState("");

    const handleSearchinputOnKeyDown = (e) => {
        if (e.key === "Enter") {
            handleSearchOnClick();
        }
    }

    const handleSearchOnClick = () => {
        setKeyword(searchInput);
    }

    const filteredProducts = productObj.products.filter(p => p.code.includes(keyword) || p.name.includes(keyword) || p.category.includes(keyword));

    


    return <div className="layout">
        <div className="container">
            <header>
                <nav>
                    <div className="header-button-group">
                        <div>
                            <button>등록</button>
                            <button>수정</button>
                            <button>삭제</button>
                        </div>
                        <div>
                            <button>확인</button>
                            <button>취소</button>
                        </div>
                    </div>
                    <div>
                        <input type="text" value={searchInput} onKeyDown={handleSearchinputOnKeyDown} onChange={(e) => setSearchInput(e.target.value)} />
                        <button onClick={handleSearchOnClick}>조회</button>
                    </div>
                </nav>
                <section>
                    <div>
                        <div>
                            <label htmlFor="">상품코드</label>
                            <input type="text" />
                        </div>
                        <div>
                            <label htmlFor="">상품명</label>
                            <input type="text" />
                        </div>
                        <div>
                            <label htmlFor="">분류</label>
                            <select name="">
                                {
                                    CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)
                                }
                            </select>
                        </div>
                    </div>
                    <div>
                        <div>
                            <label htmlFor="">단가(원)</label>
                            <input type="number" min={0} step={100} />
                        </div>
                        <div>
                            <label htmlFor="">재고 수량</label>
                            <input type="number" min={0} />
                        </div>
                        <div>
                            <label htmlFor="">등록일</label>
                            <input type="date" />
                        </div>
                    </div>
                </section>
            </header>
            <ProductTable products={filteredProducts} totalCount={productObj.products.length} /> 
        </div>
    </div>
}

export default App;