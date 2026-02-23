import Footer from './screens/Footer/Footer'
import { Outlet } from 'react-router-dom'
import Header from './screens/Header/Header'
// const crypto = require('crypto');

// const secret = "0mc7yirlm14u1gml6efdzarlcodpxec7"; // Your verification secret key
// const userId = "currentuserid" // A string UUID to identify your user

// const hash = crypto.createHmac('sha256', secret).update(userId).digest('hex');

function App() {

  return (

    // (function(){if(!window.chatbase||window.chatbase("getState")!=="initialized"){window.chatbase=(...arguments)=>{if(!window.chatbase.q){window.chatbase.q=[]}window.chatbase.q.push(arguments)};window.chatbase=new Proxy(window.chatbase,{get(target,prop){if(prop==="q"){return target.q}return(...args)=>target(prop,...args)}})}const onLoad=function(){const script=document.createElement("script");script.src="https://www.chatbase.co/embed.min.js";script.id="L_BO3xGC29bFx1vcUyToH";script.domain="www.chatbase.co";document.body.appendChild(script)};if(document.readyState==="complete"){onLoad()}else{window.addEventListener("load",onLoad)}})();

    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  )
}

export default App
