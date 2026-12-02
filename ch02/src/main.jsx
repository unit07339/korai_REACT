import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'


const main = <div></div>;

const app = () => <div></div>

// 커스텀 태그 형식으로 사용할 수 있다.
// 컴포넌트(함수)
function App() {
  // JSX를 리턴하는 함수는 무조건 컴포넌트이다.
  // 컴포넌트는 JSX만 리턴
  // 컴포넌트는 함수로 정의하며 컴포넌트의 이름은 무조건 대문자로 시작한다.(파스칼표기)
  // 커스텀 태그를 만드는 행위가 컴포넌트 만드는 행위임
  
  return <div></div>
}


createRoot(document.getElementById('root')).render(<App></App>)
