import { useRef } from 'react'
import { createRoot } from 'react-dom/client'

createRoot(document.getElementById('root')).render(<App />)

function App() {

    // 쿼리셀렉터 절대 쓰지말기
    const fileInputRef = useRef();

    const handleOnClick = () => {
        console.log(fileInputRef.current);

        fileInputRef.current.click(); // ref. 안에는 무조건 current라는 문법이 존재함, 객체, 엘리먼츠임, e.target이랑 똑같음
    }

    return <>
        <input type="file" ref={fileInputRef} />
        <button onClick={handleOnClick}>첨부파일 불러오기</button>
    </>
}
