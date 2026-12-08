import './css/index.css'
import { hello } from '@/components/hello'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = hello('world')
