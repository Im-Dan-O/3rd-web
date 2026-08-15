import './App.css';
import Header from './components/Header';
import Main from './components/Main';
import Product from './components/Product';
import Profile from './components/Profile';
import Products from './components/Products';
import {BrowserRouter, Routes, Route} from 'react-router-dom';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path='/' element={<Main />}/>
          <Route path='/product' element={<Products />}>
          <Route path = ':productId' element={<Product/>}/></Route>
          {/* <Route path='/product/:productid' element={<Product />}/> */}
          <Route path='/profile/:animal/:age' element={<Profile />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
