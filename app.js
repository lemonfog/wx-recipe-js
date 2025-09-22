// app.js
import { sign } from './utils/fetch'
import { initStyle } from './utils/util.js'

initStyle()
sign().then(() => { 
  App({})
})

