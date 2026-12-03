import { useState } from "react";


function MultiInputSample3() {
    // 배열 쓰면 좋은 점 : 반복 돌릴 수 있음

    const [sumValue, setSumValue] = useState(0);

    const [calcForms, setCalcForms] = useState([
        {
            name: "num1",
            checked: false,
            value: "",
        },
        {
            name: "num2",
            checked: false,
            value: "",
        },
        {
            name: "num3",
            checked: false,
            value: "",
        },
        {
            name: "num4",
            checked: false,
            value: "",
        },
    ]);
// form은 객체를 
    const handleCheckedOnChange = (e) => {
        const newCalcForm = calcForms.map(form => {
            if (form.name === e.target.name) {
                return {
                    ...form,
                    checked: e.target.checked, // 현재 이벤트가 일어난 checked로 바뀜
                }
            }
            return form;
        });
        setCalcForms(newCalcForm);
    }

    const handleTextInputOnChange = (e) => {
        const newCalcForm = calcForms.map(form => {
            if (form.name === e.target.name) {
                return {
                    ...form,
                    value: e.target.value,
                }
            }
            return form;
        });
        setCalcForms(newCalcForm);
    }

    const handleSumOnClick = () => {
        let result = 0;
        for (let i = 0; i < calcForms.length; i++) {
            if (calcForms[i].checked) {
                result += parseInt(calcForms[i].value); // Number도 가능
            }
        }
        setSumValue(result);
    }


    return <>
        {
            calcForms.map(form => (
                <>
                    <input type="checkbox" name={form.name} checked={form.checked} onChange={handleCheckedOnChange}/>
                    <input type="text" name={form.name} value={form.value} onChange={handleTextInputOnChange}/>
                </>
            ))
        }
        <button onClick={handleSumOnClick}>합산</button>
        <h1>합계: {sumValue}</h1>
    </>
}


// function MultiInputSample3() {

//     const [inputValues, setInputValues] = useState({
//         check1: false,
//         check2: false,
//         check3: false,
//         num1: "",
//         num2: "",
//         num3: "",
//     });

//     const [total, setTotal] = useState("");


//     const handleOnChange = (e) => {

//         const { name, value } = e.target;

//         setInputValues({
//             ...inputValues,
//             [name]: value,
//         })
//     }

//     // const handleOnClick = () => {

//     //     let sum = 0;

//     //     if(inputValues.check1) { sum += inputValues.num1 }
//     //     if(inputValues.check2) { sum += inputValues.num2 }
//     //     if(inputValues.check3) { sum += inputValues.num3 }
//     //     setTotal(sum); 

//     // }

//      const handleOnClick = () => {
//         const sum =
//             (check1 ? Number(num1) : 0) +
//             (check2 ? Number(num2) : 0) +
//             (check3 ? Number(num3) : 0);

//         setTotal(sum);
//     };

//     return <>
//         <input type="checkbox" name="check1" checked={inputValues.check1}  />
//         <input type="text" name="num1" value={inputValues.num1} onChange={handleOnChange}/>
//         <input type="checkbox" name="check2"checked={inputValues.check2}/>
//         <input type="text" name="num2" value={inputValues.num2} onChange={handleOnChange}/>
//         <input type="checkbox" name="check3"checked={inputValues.check3}/>
//         <input type="text" name="num3" value={inputValues.num3} onChange={handleOnChange}/>
//         <button onClick={handleOnClick}>합산</button>
//         <h1>합계: {total}</h1>
//     </>
// }

export default MultiInputSample3;