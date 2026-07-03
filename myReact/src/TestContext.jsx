import { createContext, useContext, useEffect, useState } from "react";
export const testContext = createContext(null);
 export default function TestProvider({children}){
  const [count, setCount]=useState(0)

  return(
    <testContext.Provider value={{count, setCount}}>
      {children}
    </testContext.Provider>
  )
}
export function Usetest(){
  return useContext(testContext)
}