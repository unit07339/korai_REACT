import "./memberDetail.css";

function MemberDetail() {

    

    return <aside className="member-detail">
        <div className="detail-header">
            <h2>회원 상세</h2>
            <p>아래 버튼으로 작업을 시작하세요.</p>
        </div>
        <fieldset className="detail-form" disabled>
            <label>
                <span className="required">아이디</span>
                <input type="text" name="memberId" />
            </label>
            <label>
                <span className="required">이름</span>
                <input type="text" name="name" />
            </label>
            <div className="row">
                <span>성별</span>
                <label className="inline">
                    <input type="radio" value="M" checked name="gender" />
                    남
                </label>
                <label className="inline">
                    <input type="radio" value="F" checked name="gender" />
                    여
                </label>
            </div>
            <label>
                <span className="required">등급</span>
                <select name="grade" id="">
                    <option value="">선택</option>
                    <option value="">일반</option>
                    <option value="">실버</option>
                    <option value="">골드</option>
                    <option value="">VIP</option>
                </select>
            </label>
            <label>
                <span>연락처</span>
                <input placeholder="010-0000-0000" type="text" name="phone" />
            </label>
            <label>
                <span>가입일</span>
                <input type="date" name="joinDate" />
            </label>
            <div className="row">
                <span>문자수신</span>
                <label className="inline">
                    <input type="checkbox" name="sms" />
                    마케팅 문자 수신 동의
                </label>
            </div>
        </fieldset>
        <div className="detail-buttons">
            <div>
                <button className="btn-register">등록</button>
                <button className="btn-modify">수정</button>
                <button className="btn-delete">삭제</button>
            </div>
            <div>
                <button className="btn-confirm" disabled>확인</button>
                <button className="btn-cancel" disabled>취소</button>
            </div>
        </div>
    </aside>


}

export default MemberDetail;