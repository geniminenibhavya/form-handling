import logo from './logo.svg';
import './App.css';
import {useRef, useState} from 'react'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import {lazy, Suspense} from 'react';

const Form = lazy(() => import('./Form'));

function App() {
  const[showForm, setShowForm] = useState(false);
 return(
  <>
  <div className='text-center mt-5'>
    <h1 className='text-primary'>Welcome to Form Handling</h1>
    <button className='btn btn-primary' onClick={() => setShowForm(true)}>Show Form</button>
  </div>
  {
    showForm && <Suspense><Form/></Suspense>
  }
  </>
 )
}

export default App;
