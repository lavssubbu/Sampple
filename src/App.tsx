import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Provider } from 'react-redux'
import { store } from './store'
import CustomerAdd from './CustomerAdd'
import CustomerView from './CustomerView'

function App() {  
  return (
    <>
	   <Provider store={store}>
      <div className="App">
        <h1>React Redux Customer Example</h1>
        <CustomerAdd />
        <CustomerView />
      </div>
    </Provider>
  
    </>
  )
}
export default App
