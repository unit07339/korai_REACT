import { useState } from "react";
import "./toolbar.css";

function Toolbar({ obj, setObj, productForm, setProductForm }) {
    const [input, setInput] = useState(0);      // 0은 "" 1은 등록 2는 수정 3은 삭제
    // const [search, setSearch] = useState();

    let inputs = '\u00A0';

    if (input === 1) {
        inputs = "등록 중 - 내용을 입력하고 확인을 누르세요"
    }
    if (input === 2) {
        inputs = "수정 중 - 수정할 상품을 1건 선택하세요"
    }
    if (input === 3) {
        inputs = "삭제 중 - 삭제할 상품을 체크하세요"
    }
    if (input === 0) {
        inputs;
    }

    const handleRegisterOnClick = () => {
        setObj((prev) => ({
            lastId: prev.lastId + 1,
            objs: [...prev.objs, {
                id: prev.lastId + 1,
                productForm
            }],
        }));
        setInput(1);
    }

    const handleModifyOnClick = () => {

        setInput(2);
    }
    const handleDeleteOnClick = () => {

        setInput(3);
    }
    const handleOnClick = () => {
        //     if (input === 1) {
        //    "등록이 추가되"
        //     }
        //     if (input === 2) {
        //     "수정이 진행되"
        //     }
        //     if (input === 3) {
        //     "삭제가 진행되"
        //     }

        setInput(0);
    }
    const handleCancelOnClick = () => {

        setInput(0);
    }
    const handleFindOnClick = () => {

    }

    return <div className="toolbar">
        <div className="crud-buttons">
            <button className="btn-register" onClick={handleRegisterOnClick}>등록</button>
            <button className="btn-modify" onClick={handleModifyOnClick}>수정</button>
            <button className="btn-delete" onClick={handleDeleteOnClick}>삭제</button>
            <span className="divider"></span>
            <button className="btn-confirm" onClick={handleOnClick}>확인</button>
            <button className="btn-cancel" onClick={handleCancelOnClick}>취소</button>
            <span className="mode-label">{inputs}</span>
        </div>
        <div className="search-box">
            <input type="text" placeholder="상품코드 / 상품명 / 분류 검색" />
            <button onClick={handleFindOnClick}>조회</button>
        </div>

    </div>
}

export default Toolbar;