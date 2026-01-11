import React from 'react'
import Counter from './components/Counter'
import ToggleButton from './components/ToggleButton'
import ShowHideText from './components/ShowHideText'
import ControlledInput from './components/ControlledInput'
import AddItemList from './components/AddItemList'
import TodoList from './components/TodoList'
import PasswordInput from './components/PasswordInput'

const App = () => {
  return (
    <div>
      <Counter/>
      <ToggleButton/>
      <ShowHideText/>
      <PasswordInput/>
      <ControlledInput/>
      <AddItemList/>
      <TodoList/>
    </div>
  )
}

export default App
