
import './App.css';
import * as React from 'react';



import AboutSection from './component/Aboutsection';
import Herosection from './component/Herosection';
import Navbar from './component/Navbar';
import Section from './component/Section';


function App() {


  return (
   <>
      <Navbar/>
      <Herosection/>
      <AboutSection/>
      <Section/>
   </>
  );
}




export default App;
