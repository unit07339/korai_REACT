import { useEffect, useState } from "react";
import axios from "axios";

function Signup() {
    const FORM_EMPTY = {
        email: "",
        password: "",
        confirmPassword: "",
        nickname: "",
    }

    const ERROR_EMPTY = {
        email: "",
        password: "",
        confirmPassword: "",
        nickname: "",
    }

    const [form, setForm] = useState(FORM_EMPTY);
    const [errors, setErrors] = useState(ERROR_EMPTY);

    const handleFormOnChange = (e) => {
        const { name, value } = e.target;

        setForm(prev => ({
            ...prev,
            [name]: value,
        }));
    }

    useEffect(() => {
        const REGEXP = {
            email: /^(?=.{1,254}$)[A-Za-z0-9._%+-]+@(?:[A-Za-z0-9-]+\.)+[A-Za-z]{2,}$/,
            password: /^(?=.*[A-Za-z])(?=.*\d)(?=.*[!@#$%^&*()_+=-])[A-Za-z\d!@#$%^&*()_+=-]{8,20}$/,
            nickname: /^[가-힣A-Za-z0-9]{2,10}$/,
        }

        const VALIDATOR = {
            email: ({ email }) => REGEXP.email.test(email) ? "" : "올바른 이메일 형식이 아닙니다.",   // 구조분해
            password: ({ password }) => REGEXP.password.test(password) ? "" : "비밀번호는 영문, 숫자, 특수문자를 모두 포함해 8~20자로 입력해 주세요.",
            confirmPassword: ({ password, confirmPassword }) => {
                if (!(confirmPassword.trim())) {
                    return "비밀번호를 한번 더 입력해주세요.";
                }
                return password === confirmPassword ? "" : "비밀번호가 일치하지 않습니다."
            },
            nickname: ({ nickname }) => REGEXP.nickname.test(nickname) ? "" : "닉네임은 한글, 영문, 숫자만 사용해 2~10자로 입력해 주세요."
        }

        setErrors({
            email: VALIDATOR.email(form),
            password: VALIDATOR.password(form),
            confirmPassword: VALIDATOR.confirmPassword(form),
            nickname: VALIDATOR.nickname(form),
        });

    }, [form]);

    const handleSignupOnClick = async () => {
        const { confirmPassword, ...signupUser } = form;
        const response = await axios.post("http://localhost:8080/api/auth/signup", signupUser);
        console.log(response);
    }

    return <>

        <div>
            <h1>회원가입</h1>
        </div>
        <div>
            <input type="text" placeholder='이메일' name="email" value={form.email} onChange={handleFormOnChange} />
            <div>{errors.email}</div>
        </div>
        <div>
            <input type="text" placeholder='비밀번호' name="password" value={form.password} onChange={handleFormOnChange} />
            <div>{errors.password}</div>
        </div>
        <div>
            <input type="text" placeholder='비밀번호확인' name="confirmPassword" value={form.confirmPassword} onChange={handleFormOnChange} />
            <div>{errors.confirmPassword}</div>
        </div>
        <div>
            <input type="text" placeholder='닉네임' name="nickname" value={form.nickname} onChange={handleFormOnChange} />
            <div>{errors.nickname}</div>
        </div>
        <button disabled={Object.values(errors).map(v => v.trim() !== "").includes(true)} onClick={handleSignupOnClick}>가입하기</button>
    </>
}

export default Signup;