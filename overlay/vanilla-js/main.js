import './css/index.css'
import { hello } from './components/hello.js'

document.querySelector('#app').innerHTML = hello('world')
