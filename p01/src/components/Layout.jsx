function Layout() {


        const modifyProduct = () => {
    // 1. 고른 상품이 없으면 멈추기
    if (checkedIds.length !== 1) {
        alert("수정할 상품을 선택하세요.");
        return;
    }

    const modifyId = checkedIds[0];

    // 2. 상품코드 중복 검사 (자기 자신은 빼고)
    if (productObj.products.some(p => p.id !== modifyId && p.code === form.code)) {
        alert("이미 있는 상품코드입니다.");
        return;
    }

    // 3. id가 같은 상품만 form 값으로 바꾸기
    setProductObj(prev => ({
        ...prev,
        products: prev.products.map(p => {
            if (p.id === modifyId) {
                return {
                    ...p,
                    ...form,
                };
            }
            return p;
        }),
    }));

    // 4. 처음 화면으로
    resetAll();
}
}



return <></>


export default Layout;