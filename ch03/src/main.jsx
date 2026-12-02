import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// 컴포넌트
function App() {
    const ages = [33, 34, 35];
    const n3 = 30;  // 아래의 n3={30} 을 표현식이라고 부름


    return <div>
        <Header n="10" n2="20" n3={30} /> {/* 앞으로 {}중괄호 무조건 사용 */}
        <Main nums={[10, 20, 30, 40]} names={["김준일", "김준이"]} ages={ages}></Main>
        <Footer phone={"010-1234-5678"} url={"http://test.com"} />
        <ParentBox ChildBox={<ChildBox />}></ParentBox>
        <ParentBox2>
            <ChildBox></ChildBox>
        </ParentBox2>
    </div>
}
// JSX 표현식 안에 값을 사용하려면 {} 중괄호를 사용해야함

// JSX를 리턴하면 컴포넌트
// 컴포넌트 props의 특징 (무조건 객체로 전달됨)
function Header(props) { // 하나의 객체로 묶여서 들어옴. 매개변수 하나씩 들어오는 게 아님
    console.log(props.n);
    console.log(props.n2); // 객체라서 이런 식으로 꺼내야됨
    return <header></header>
}

function Main(props) {
    console.log(props);
    return <main>
        <input type="text" />
    </main>
}

function Footer({ phone, url }) {
    const student = {
        name: "김준일",
        age: 33,
        address: "부산진구",
    }

    // 구조 분해를 하는 이유 : 
    // 1. 코드가 깔끔해짐(원래는 5줄을 1줄로 표현)
    // 2. 컴포넌트에서는 무조건 구조분해

    // 컴포넌트 만들 때 매개변수에 props 적지말고 구조분해해서 적기 ex) phone, url 처름
    // 구조 분해(객체)
    // 필요한 것만 구조분해 할 수 있음 const { name, address } = student; const age = student.age;

    const { name, age, address } = student;

    console.log(name);
    console.log(age);
    console.log(address);

    //원래는 이렇게 씀
    const name2 = student.name;

    // 구조 분해(배열) , 순서 상관 있음, vip를 대입하는 공간 만들어야함
    const [size, color] = [30, 'red', 'vip'];
    console.log(size, color);

    const { n1, n2 } = props; // 매개변수에도 구조분해를 사용할 수 있음, 아래쪽 예시


    return <footer></footer>
}

function ParentBox({ ChildBox }) {

    return <div>
        <h3>부모 박스</h3>
        {ChildBox}
    </div>
}

function ParentBox2({ children }) {
    // children 은 위에 <ParentBOx2> 안에 <ChildBox> 넣으면 자동으로 생기는 키 값임
    // 여는 태그와 닫는 태그 사이에 넣은 내용을 리액트가 
    // props 객체의 children이라는 키에 자동으로 담아 준다. 
    // 키 이름은 children으로 정해져 있어서 바꿀 수 없다.
    return <div>
        <h3>부모 박스2</h3>
        {children}
    </div>
}


function ChildBox() {

    return <div>
        <h3>자식 박스</h3>
    </div>
}

createRoot(document.getElementById('root')).render(<App />)


// 매개변수에도 구조분해를 사용할 수 있음
// 매개변수가 3개임
// 첫 번째 매개변수 구조분해해서 받아옴(name, age)
// 두 번째 매개변수는 배열, 세 번째는 문자열
// 받을 때부터 구조 분해해서 받는 것임
fx1({ name: "김준일", age: 33 }, [10, 20, 30], "부산진구");

function fx1({ name, age }, [n1, n2, n3], address) {
    console.log(name);
    console.log(age);
    console.log(n1);
    console.log(n2);
    console.log(n3);
    console.log(address);
}

