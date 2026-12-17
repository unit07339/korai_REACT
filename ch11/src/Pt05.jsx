function Pt05() {

    const axios = {
        post: async (url, data) => { 
            const response = await fetch(url, {
                method: "POST",
                body: JSON.stringify(data),
                headers: {
                    "Content-Type": "application/json",
                }
            });
            const responseJson = await response.json();
            return {
                config: {},
                data: responseJson,
                status: response.status,
                statusText: response.statusText,
                duration: 0,
                headers: response.headers,
                request: null
            }
         }
    } // 함수 앞에 async 붙이면 new Promise 안해도 Promise

    const handleRegisterOnClick = () => {
        axios.post( // axios의 return은 promise
            "http://localhost:8080/api/users",
            {
                username: "test11",
                password: "12341234",
                name: "김준일",
                email: "test@gmail.com",
            } // 인텔리제이의 dto랑 맞춰야함
        ).then(response => console.log(response))
    }

    return <>
        <button onClick={handleRegisterOnClick}>등록</button>
    </>
}

export default Pt05;