import Eventcall from './Components/Event'
import Usecolor from './Components/state'
import Props from './Components/Props'
import Control from './Components/Control'
import Skills from './Components/Skills'
import Ratio from './Components/Ratio'
import Loops from './Components/Loops'
import UseEffect from './Components/UseEffect'
import InlineStyle from './Components/InlineStyle'
import ExternalStyle from './Components/ExternalStyle'

const App = () => {

  const userName = "sahil gupta"
  let x = 10
  let y = 20

  const userObject = {
    firstName: "sahil",
    lastName: "gupta",
    age : 22,
    address : {
      street: "123 main st",
      city: "new york",
      state: "ny"
    }

  }

  const newArr = ["bike", "car" , "bus"]


  const operation = (a, b) => {
    if (a > b) {
      return a + b
    } else {
      return a * b
    }

  }

  return (
    <div>
      <h1>the name is {userName}</h1>
      <h1>the sum is {x+y}</h1>
      <h3>{userObject.age}</h3>
      <h2>{userObject.lastName}</h2>
      <h2>
        {newArr.map((item, idx) => (
          <span key={idx}>{item}{idx < newArr.length - 1 ? ', ' : ''}</span>
        ))}
      </h2>
      <h2>{operation(12, 10)}</h2>
      <p>
        Address: {userObject.address.street}, {userObject.address.city}, {userObject.address.state}
      </p>
      <Eventcall />
      <Usecolor />
      <Props userName="sahil" age={33} Email="sahil@gmail.com" />
      <Control/>
      <Skills/>
      <Ratio/>
      <Loops/>
      <UseEffect/>
      <InlineStyle/>
      <ExternalStyle />
      
    </div>
  )
}



export default App
