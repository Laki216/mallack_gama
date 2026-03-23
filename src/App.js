import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import MakePayment from './Components/MakePayment';
import SignUpComponent from './Components/SignUpComponent';
import SignInComponent from './Components/SignInComponent';
import AddProductComponent from './Components/AddProductComponent';
import GetProductsComponent from './Components/GetProductsComponent';



import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.min.js"
import NavbarComponent from './Components/NavbarComponent';
function App() {
  return (
    
    <BrowserRouter>
      <div className="container-fluid">
        <div className="App">
    
          <header className="App-header">
            <h1>Mallack Gama</h1>
            <NavbarComponent/>
            
          </header>


          <Routes>
            <Route path='/' element={<GetProductsComponent/>} />
            <Route path='/addproduct' element={<AddProductComponent/>} />
            <Route path='/signup' element={<SignUpComponent/>} />
            <Route path='/signin' element={<SignInComponent/>} />
            <Route path='/makepayment'element={<MakePayment/>} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
