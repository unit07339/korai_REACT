import { useEffect } from 'react';
import { useState } from 'react';
import { createRoot } from 'react-dom/client'
import Pt01 from './Pt01';
import Pt02 from './Pt02';
import Pt03 from './Pt03';
import Pt04 from './Pt04';
import Pt05 from './Pt05';
import Pt06 from './Pt06';


createRoot(document.getElementById('root')).render(<Pt04 />)


function App() {
    console.log("App 호출");
    const [a, setA] = useState(10);
    const [b, setB] = useState(30);
    const [c, setC] = useState(30);

    useEffect(() => { console.log("App 마운트") }); // [] 없으면 무조건 실행. 근데 return 되고 나서 실행됨. 
    useEffect(() => { console.log("App 마운트2") }, [a, b]); // [] 안의 상태가 바꼈을 때만 콜백하라. 
    // 첫번째 매개변수로 콜백함수가 무조건 들어감 , 두 번째는 [] dependency. 마운트 뜻은 장착.
    // 장착할 때 (안에 들어있는 콜백함수를) 실행하게끔 예약한 것임. 
    // 상태에 따라서 useEffect 할지 말지 결정할 수 있음.
    // 무조건 한번은 (콜백 안에 있는 거 )호출됨.
    useEffect(() => { console.log("App 마운트3") }, []);
    // [] 빈배열은 최초 한번만 실행하라(랜더링 될때만 실행됨)


    return <>
        <button onClick={() => setA(prev => prev + 1)}>A버튼</button>
        <button onClick={() => setB(prev => prev + 1)}>B버튼</button>
        <button onClick={() => setC(prev => prev + 1)}>C버튼</button>
        <Box1>

        </Box1>
        <Box2>

        </Box2>
        <Box3>

        </Box3>

        <Box4>

        </Box4>

    </>
}
// 함수를 JSX로 만들어서 호출되는 것임.
function Box1() {
    console.log("Box1 호출");
    const [b1, setB1] = useState(20); // b1 상태만 바꿔서 Box1 함수만 재호출 되기 때문에 button 누르면 박스1만 호출
    useEffect(() => { console.log("Box1 마운트") });
    // 실행되는 시점이 다름 return 전이냐 후냐가 중요함.

    return <div>
        <button onClick={() => setB1(b1 + 1)}>B1버튼</button>

    </div>
}

function Box2() {
    console.log("Box2 호출");

    return <div>

    </div>
}


function Box3() {
    const [n1, setN1] = useState(10);
    const [n2, setN2] = useState(0);
    const [isLoading, setLoading] = useState(true);

    const handleOnClick = () => {
        const r = n1 + 1;
        setN1(r);
        setN2(r * 2);
    }

    useEffect(() => {
        if (isLoading) {
            setLoading(false);
            return;
        }
        setN2(n1 * 2);
    }, [n1])

    return <>
        <button onClick={handleOnClick}>증가</button>
        <h1>{n1}</h1>
        <h1>{n2}</h1>
    </>
}

function Box4() {
    const [b4, setB4] = useState(0);
    const handleOnClick = () => {
        setB4(prev => prev + 1);
    }


    useEffect(() => {
        console.log("Box4 마운트", b4);


        return () => {
            console.log("Box4 언마운트", b4);

        }
        // 해제하고 싶을 때는(언마운트) return을 걸어줌, return 값은 함수
        // useEffect 는 마운트 될때 실행하는 함수이다. 

    }, [b4]);

    return <>
        <button onClick={handleOnClick}>B4버튼</button>
    </>
}


let mount = () => { } // 초기화
let unmount = () => { } // 초기화, 아무것도 존재하지 않음

function uF(callBack) {
    mount = callBack; // 콜백을 mount에 저장 /  콜백이 mount이고 이 리턴값이 언마운트니까
    unmount = mount(); // 콜백을 실행하고, 그 return 값(cleanup 함수)을 unmount에 저장 / (unmount는 mount의 결과)여기 return 값이 들어감
}

uF(() => {
    console.log("마운트");
    return () => {
        console.log("언마운트");

    }

}); // uF() 안의 내용이 콜백임, 