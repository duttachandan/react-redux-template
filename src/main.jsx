import React from 'react'
import ReactDOM from 'react-dom/client'
import Routes from "./Routes.jsx"
import { Provider } from 'react-redux'
import { store } from './app/Store.jsx'


ReactDOM.createRoot(document.getElementById('root')).render(

  <React.StrictMode>
    <Provider store={store}>
      <Routes />
    </Provider>
  </React.StrictMode>,
)
