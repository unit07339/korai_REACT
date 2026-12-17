import axios from "axios";

function Pt04() {

    const handleRegisterOnClick = () => {
        axios.post( // axios의 return은 promise
            "http://localhost:8080/api/users",
            { // 이건 JSON
                username: "test11",
                password: "12341234",
                name: "김준일",
                email: "test@gmail.com",
            } // 인텔리제이의 dto랑 맞춰야함. 이건 data임.
        ).then((r) => {console.log(r); // r 은 매개변수(함수의 매개변수명은 마음대로 사용 가능)
        });
    }


    


// posts ( 컨트롤러 dto 만들고 axios post 요청 하나더 만들)
    const handleRegisterOnClick2 = () => {
        axios.post(
            "http://localhost:8080/api/posts",
            {
                userId: 1,
                title: "첫 글",
                content: "안녕하세요",
            }
        );
    }

    const handleSearchOnClick = async () => {
        const response = await axios.get(
            "http://localhost:8080/api/users",
            { 
                params: {
                    page: 1,
                    rowCount: 30,
                }, // params는 객체. 키 벨류 키 벨류 이기 때문에
            } // 이건 config임
        );
        console.log(response);
        
    }


    // post의 get요청
    const handleSearchOnClick11 = async () => {
        const response = await axios.get(
            "http://localhost:8080/api/posts",
            {
                params: {
                    page: 1,
                    rowCount: 70,
                },
            }
        );
        console.log(response);
        
    } 

    
    const handleSearchOnClick2 = async () => {
        const response = await axios.get(
            `http://localhost:8080/api/users?page=${2}&rowCount=${50}`
        );
        console.log(response); // 다건 조회는 배열/ 리스트로 
    }

    const handleSearchOnClick3 = async () => {
        const userId = 10;
        const response = await axios.get(`http://localhost:8080/api/users/${userId}` );
        console.log(response); // 단건 조회
    }


    const handleSearchOnClick22 = async () => {
        const response = await axios.get(
            `http://localhost:8080/api/posts?page=${2}&rowCount=${50}`
        );
        console.log(response); 
    }
    



    return <>
        <button onClick={handleRegisterOnClick}>등록</button>
        <button onClick={handleRegisterOnClick2}>등록2</button>
        <button onClick={handleSearchOnClick}>조회</button>
        <button onClick={handleSearchOnClick2}>조회2</button>
        <button onClick={handleSearchOnClick3}>조회3</button>
        <button onClick={handleSearchOnClick11}>조회11</button>
        <button onClick={handleSearchOnClick22}>조회22</button>
    </>
}

export default Pt04;