import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import ReactDOM from "react-dom/client";
import './index.css'
import App from './App.jsx'
import "bootstrap/dist/css/bootstrap.rtl.min.css";
import "./index.css";

createRoot(document.getElementById('root')).render(
<BrowserRouter basename="/my-gallery-mahshid">
  <App />
</BrowserRouter>
)
