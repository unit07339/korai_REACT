import "./productTable.css";

function ProductTable(product, setProduct) {


    return <div>
        <div>
            <span>조회<b>${ }</b>건 / 전체 ${ }건 · 선택 <b>${ }</b> 건 </span>
            <span>재고금액 합계 <b>${ }</b> 원</span>
        </div>
        <table>
            <thead>
                <tr>
                    <th class="check">
                        <input type="checkbox" />
                    </th>
                    <th value>번호</th>
                    <th>상품코드</th>
                    <th>상품명</th>
                    <th>분류</th>
                    <th>단가</th>
                    <th>재고</th>
                    <th>재고금액</th>
                    <th>등록일</th>
                </tr>
            </thead>
        </table>
    </div>
}

export default ProductTable;