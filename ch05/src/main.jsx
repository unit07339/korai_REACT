import { useState } from 'react';
import { createRoot } from 'react-dom/client'
import InputSample from './InputSample';
import MultiInputSample from './MultiInputSample';
import MultiInputSample2 from './MultiInputSample2';
import MultiInputSample3 from './MultiInputSample3';
import MultiInputSample4 from './MultiInputSample4';



createRoot(document.getElementById('root')).render(<MultiInputSample4 />)


function App4() {

    let nums = [10, 20, 30, 40];

    nums = nums.map(n => {
        if (n === 20) {
            return 50;
        }
        return n;
    })
// map은 새로운 배열 (주소가 바뀜)
// map은 반복돌면서 함수 호출하는 행위
// => 함수정의 , n 은 매개변수
// map은 전체치환, 위는 조건부치환

    return <></>
}







function App3() {

    const e = {
        target: {
            name: "username",
            value: "test1111",
        }
    }

    let user = {
        username: "test",
        password: "1234",
        name: "테스트",
    }

    user = {
        // username: "test",
        // password: "1234",
        // name: "테스트",
        ...user,
        username: "test1234", // 키 값 중복 x, 뒤에꺼가 덮어씀
    }

    user = {
        ...user,
        [e.target.name]: e.target.value, // 키 값으로 쓰고 싶어서 문자열에 []
    }

    return <></>
}






function App2() {
    const [username, setUsername] = useState("test1234");
    const [password, setPassword] = useState("12341234");
    const [num, setNum] = useState(-9007189999999999);

    const handleResetOnClick = () => {
        setUsername("1234");
        setPassword("5678");
    }

    const handleNumOnClick = (n) => {
        setNum(num + n);
    }

    const fx = () => handleNumOnClick(1);

    return <>
        <h1>{num}</h1>
        {username}, {password}
        <button onClick={handleResetOnClick}>reset</button>
        <button onClick={fx}>+1</button>
        <button onClick={() => handleNumOnClick(-1)}>-1</button>

    </>
}

// useState 의 return 은 배열[ value, () => {}], set이 일어나면 함수재호출
// username = "abc" 로는 화면바꿀 수 없음. 무조건 set으로 바꿔야함
// 화면을 바꾸려면 상태를 바꿔야함. (set), 쿼리셀렉터 절대 쓰면 안됨.






function App() {
    let count = 0;
    const username = [usernameValue, (v) => { console.log(v) }];
    console.log(username[0]);
    username[1](10);
    const a = () => { };
    a();

    // const countState = useState(0);
    // const countValue = countState[0];
    // const setCountValue = countState[1];

    const [countValue, setCountValue] = useState(0);
    // 배열 0번째 인덱스는 값, 1번째 인덱스는 세터함수

    const handleUpOnClick = () => {
        count++;
        console.log(count);
    }

    const handleUpOnClick2 = () => {
        setCountValue(countValue + 1);
    }

    console.log("함수 다시 호출??");

    return <>
        <h1>{count}</h1>
        <button onClick={handleUpOnClick}>+1</button>

        <h1>{countValue}</h1>
        <button onClick={handleUpOnClick2}>+1</button>
    </>
}
