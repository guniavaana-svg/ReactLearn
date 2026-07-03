import  {Usetest, testContext } from "../TestContext"
function Count (){
    const {count, setCount}=Usetest()
    return(
        <button
          type="button"
          className="counter"
          onClick={()=>{setCount((prev)=>prev+1)}}
        >
          Count is {count}
        </button>
    )
}
export default Count