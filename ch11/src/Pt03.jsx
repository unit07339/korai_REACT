
function Pt03() {
    // const arr = [new Promise(), new Promise()];
    // for (let i = 0; i < arr.length; i++) {
    //     arr[i].then();
    // }

    // const obj = {
    //     p2: new Promise(),
    // }
    // obj.p2.then();

    // const p1 = new Promise();
    // p1.then();

    // // new Promise(); // new 붙으면 클래스이고 생성자 호출
    // new Promise().then(); //객체면 . 으로 참조할 수 있음
    // (async () => { })().then();
    // () => new Promise()().then();
    // (() => { new Promise() })().then(); // promise 객체를 리턴함/ .then() 은 함수호출 / 
    // new Promise().then().then();

    // // .then 앞은 무조건 promise 객체 / promise 객체에만 .then을 찍을 것임

    const a1 = 10;
    console.log(a1 + 20);
    new Promise(rs => rs(30)).then(r => console.log(a1 + r));
    console.log(a1 + 40);
    const ap = async () => { return 50; }; // 이 코드 return는 promise의 rs임
    ap().then(r => console.log(a1 + r));
    console.log(a1 + 60);


    // async 함수 안에만  await 사용할 수 있음
    async function req() {
        return 200;
    }
    // 위아래 같은 코드 , await 뒤에는 promise 객체가 옴
    const req2 = async () => {
        const r1 = await new Promise(rs => rs(100));
        console.log(r1 + a1);

        const r2 = await ap();
        console.log(r2 + a1);

        const r3 = await req();
        console.log(r3 + a1);
    }
    // 위의 req2 전체가 비동기임
    req2();




    return <></>
}

export default Pt03;