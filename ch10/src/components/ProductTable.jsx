function ProductTable({ mode, products, checkedIds, totalCount, onCheck, onCheckAll }) { // 컴포넌트를 나눠놔서 props 필요한 것임. 

    const totalAmount = products.reduce((acc, cur) => acc + (cur.price * cur.stock), 0) // reduce 계속 다음거 더하는 것
    // 상태가 변하면 해당 함수 호출이 다시 일어남, 그 때 값이 변하는 것. 그래서 상태를 안써도 됨.
    const ischeckable = ["modify", "delete"].includes(mode);
    // const isAllChecked = products.length > 0 && products.filter(p => !checkedIds.find(id => id === p.id)).length === 0;
    const isAllChecked = products.length > 0 && products.every(p => checkedIds.includes(p.id)); // every 함수 사용
    // filter는 false면 새 배열에 안담음.

    return <main>
        <div>
            <div>조회: {products.length}건 / 전체: {totalCount}건</div>
            <div>재고 금액 합계: {totalAmount}원</div>
        </div>
        <table>
            <thead>
                <tr>
                    <th>
                        <input type="checkbox" checked={isAllChecked} disabled={!ischeckable || mode !== "delete"} onChange={onCheckAll} />
                    </th>
                    <th>상품코드</th>
                    <th>상품명</th>
                    <th>분류</th>
                    <th>단가(원)</th>
                    <th>재고 수량</th>
                    <th>등록일</th>
                </tr>
            </thead>
            <tbody>
                {// 배열만 반복돌릴 수 있어서 object의 products 만 반복돌릴 수 있음 (기존 객체 화면에 띄우기) // 필터로 한번 거르고 걸러진 애들을 map 돌려서 나오게 함, filter는 조건이 true 면 걸러냄
                    products.map(p => (
                        <tr key={p.id}>
                            <td>
                                <input type="checkbox" disabled={!ischeckable} checked={checkedIds.includes(p.id)} onChange={() => onCheck(p.id)} />
                            </td>
                            <td>{p.code}</td>
                            <td>{p.name}</td>
                            <td>{p.category}</td>
                            <td>{p.price}</td>
                            <td>{p.stock}</td>
                            <td>{p.regDate}</td>
                        </tr>
                    ))
                }
            </tbody>
        </table>
    </main>

}

export default ProductTable;