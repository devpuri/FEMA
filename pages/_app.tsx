import '../styles/globals.css'
import type { AppProps } from 'next/app'
// import '../configureAmplify'
import Navbar from "./components/navbar";


export default function App({ Component, pageProps }: AppProps) {
  return (
    <div>
      <header>
        
      <Navbar />
      <div className='parentDiv'>
        <Component {...pageProps} />
      </div>
      </header>
    </div>
  );
  
}
