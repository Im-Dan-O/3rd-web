import { useContext } from "react"
import MyContext from "../utils/Context"

function GrandParent() {
  return <Parent/>
}

function Parent() {
  return <Child/>
}

function Child() {
  return <Message/>
}

function Message(){
  const value = useContext(MyContext)
  return <div>직접받은 데이터 : {value} </div>
}

export {GrandParent, Parent};