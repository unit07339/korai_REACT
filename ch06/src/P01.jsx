import { useState } from "react";

function Practice01() {
    // 1. 입력값을 기억할 state들
    const [name, setName] = useState("");          // 이름
    const [age, setAge] = useState("");            // 나이대
    const [lang, setLang] = useState("");          // 주 사용 언어 (하나만)
    const [interests, setInterests] = useState([]); // 관심 분야 (여러 개 → 배열)
    const [agree, setAgree] = useState(false);     // 개인정보 동의 (true/false)

    // 2. 관심 분야 체크박스: 체크하면 배열에 추가, 해제하면 배열에서 빼기
    const handleInterest = (e) => {
        const value = e.target.value;
        if (e.target.checked) {
            setInterests([...interests, value]);
        } else {
            setInterests(interests.filter((item) => item !== value));
        }
    };

    // 3. 제출 버튼
    const handleSubmit = () => {
        alert(
            `이름: ${name}\n` +
            `나이대: ${age}\n` +
            `주 사용 언어: ${lang}\n` +
            `관심 분야: ${interests.join(", ")}`
        );
    };

    // 4. 초기화 버튼
    const handleReset = () => {
        setName("");
        setAge("");
        setLang("");
        setInterests([]);
        setAgree(false);
    };

    return <>
        <p>개발자 커뮤니티 가입 설문</p>
        <div>
            <span>이름: </span>
            <input type="text" placeholder="홍길동"
                value={name}
                onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
            <span>나이대: </span>
            <select value={age} onChange={(e) => setAge(e.target.value)}>
                <option value="">선택하세요</option>
                <option value="10대">10대</option>
                <option value="20대">20대</option>
                <option value="30대">30대</option>
                <option value="40대">40대</option>
                <option value="50대">50대</option>
                <option value="60대">60대</option>
            </select>
        </div>
        <div>
            <p>주 사용 언어</p>
            <label>
                <input type="radio" name="lang" value="Java"
                    checked={lang === "Java"}
                    onChange={(e) => setLang(e.target.value)} />
                <span>Java</span>
            </label>
            <label>
                <input type="radio" name="lang" value="JavaScript"
                    checked={lang === "JavaScript"}
                    onChange={(e) => setLang(e.target.value)} />
                <span>JavaScript</span>
            </label>
            <label>
                <input type="radio" name="lang" value="Python"
                    checked={lang === "Python"}
                    onChange={(e) => setLang(e.target.value)} />
                <span>Python</span>
            </label>
        </div>
        <div>
            <p>관심 분야 (복수 선택)</p>
            <label>
                <input type="checkbox" value="프론트엔드"
                    checked={interests.includes("프론트엔드")}
                    onChange={handleInterest} />
                <span>프론트엔드</span>
            </label>
            <label>
                <input type="checkbox" value="백엔드"
                    checked={interests.includes("백엔드")}
                    onChange={handleInterest} />
                <span>백엔드</span>
            </label>
            <label>
                <input type="checkbox" value="데이터베이스"
                    checked={interests.includes("데이터베이스")}
                    onChange={handleInterest} />
                <span>데이터베이스</span>
            </label>
            <label>
                <input type="checkbox" value="AI"
                    checked={interests.includes("AI")}
                    onChange={handleInterest} />
                <span>AI</span>
            </label>
        </div>
        <label>
            <input type="checkbox"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)} />
            <span>개인정보 수집에 동의합니다</span>
        </label>
        <div>
            <button onClick={handleSubmit} disabled={!agree}>제출</button>
            <button onClick={handleReset}>초기화</button>
        </div>
    </>
}

export default Practice01;




const handleModifyConfirmOnClick = () => {
    setTodoObj((prev) => ({
        ...prev,
        todos: prev.todos.map(todo => {
            if (todo.id === modificationId) {
                return {
                    ...todo,
                    content: modifyForm,
                }
            }
            return todo;
        }),
    }));

    setModificationId(0);
}
