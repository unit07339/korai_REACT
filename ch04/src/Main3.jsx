function Main3() {
    
    const isShow = true;
    // const isShow = false;

    console.log(0 || true || 10);
    console.log(true && 1 && 10); // 결과가 결정되면 그 값이 출력, 뒤로 갈 필요가 없음

    return <>
        {isShow ? <h1>보임</h1> : <></>}
        {isShow && <h1>보임</h1>}
        {isShow || <h1>보임</h1>}
        {true}  {/* 눈에 안보임 */}
    </>
}

export default Main3;