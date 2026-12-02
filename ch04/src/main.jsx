import { createRoot } from 'react-dom/client'
import App, { App2 as Div, App3 } from './App'

// defalut만 {} 중괄호로 감싸지 않음.
createRoot(document.getElementById('root')).render(<div>
<App /> {/* App은 default 라서 원하는 이름으로 바꿔도 as가 자동으로, ex) AAA / 기본적으로는 자기 이름으로 가져옴*/}
<Div /> {/* 일반 태그랑 구분하려고 컴포넌트는 대문자로 써야함. */}
<App3 />
</div>)
