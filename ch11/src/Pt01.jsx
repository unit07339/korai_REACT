import { useEffect, useState } from "react";

function Pt01() {
 // 좋아요 버튼 like버튼을 누르면 result에 두개의 합이 저장되게
 // sum이 될때 like1 을 클릭하면 10 배 곱해서 더하고 like2 100배 곱해서 더하기

 const [like1, setLike1] = useState(0);
 const [like2, setLike2] = useState(0);
 const [result, setResult] = useState(0);

//  useEffect(() => {
//     setResult((like1 * 10) + (like2 * 100));
//  }, [like1, like2])

useEffect(() => {
    setResult(prev => prev + (like1 * 10));
}, [like1]);


useEffect(() => {
    setResult(prev => prev + (like2 * 100));
}, [like2]);




 


    return <>
    <button onClick={() => setLike1(prev => prev + 1 )} >좋아요1</button>
    <h1>like count1: {like1}</h1>
    <button onClick={() => setLike2(prev => prev + 1 )}>좋아요2</button>
    <h1>like count2: {like2}</h1>
    <h1>like sum: {result}</h1>
    </>
}

export default Pt01;