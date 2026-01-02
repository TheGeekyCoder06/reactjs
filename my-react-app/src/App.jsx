import './App.css'
import Button from './components/context-components/button'
import Text from './components/context-components/text'
import Products from './components/products'
import Recepies from './components/recipes'
import Users from './components/user'
import GlobalProvider from './context'
import Counter from './Counter'
function App() {
  return (
    <>
    <GlobalProvider>
        <h1>React Demo</h1>
        {/* <Products /> */}
        {/* <Users /> */}
        {/* <Recepies /> */}
        <Button />
        <Text />
    </GlobalProvider>
    <Counter />
    </>
  )
}
export default App
