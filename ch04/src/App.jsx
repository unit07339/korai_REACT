// 모듈화 
// (function 분리, 함수명과 동일한 파일명, 

import { Fragment } from "react";
import Main2 from "./Main2";
import Main3 from "./Main3";
import Main4 from "./Main4";

// export 해야함(import 하려면 해야함), )
function App() {
    return <Fragment>
        <h1>test</h1>
        <h2>test2</h2>
        <Main2 />
        <Main3 />
        <Main4 isShow page={3} /> {/* 속성명만 주면 true, 속성명 안주면 false */}
    </Fragment>
}

export function App2() {
    return <></> 
    // Fragment랑 비어있는 태그랑 기능이 똑같음, div로 감싸지 않아도 됨, 일단 Fragment로 감싸기

}

export function App3() {
    return <></>

}




export default App; // 컴포넌트를 만들때는 default 쓰기