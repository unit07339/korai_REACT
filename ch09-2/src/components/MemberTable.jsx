import "./memberTable.css";

function MemberTable() {

    return <section className="member-table">
        <div className="table-info">
            <span>조회<b>{ }</b>명 / 전체{ }명</span>
            <span>문자 수신 동의<b>{ }</b>명</span>
        </div>
        <div className="table-wrap">
            <table>
                <thead>
                    <tr>
                        <th className="check">
                            <input disabled type="checkbox" />
                        </th>
                        <th>아이디</th>
                        <th>이름</th>
                        <th>성별</th>
                        <th>등급</th>
                        <th>연락처</th>
                        <th>가입일</th>
                        <th>문자수신</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td className="check">
                            <input type="checkbox" disabled />
                        </td>
                        <td>아이디</td>
                        <td>이름</td>
                        <td>성별</td>
                        <td>
                            <span className="badge ??">등급</span>
                        </td>
                        <td>연락처</td>
                        <td>가입일</td>
                        <td>문자수신</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </section>
}

export default MemberTable;