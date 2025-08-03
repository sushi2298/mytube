import { Provider } from 'react-redux';
import './App.css';
import Body from './components/Body';
import Header from './components/Header';
import store from './utils/store';
import { BrowserRouter, Route, Routes } from 'react-router';
import MainContainer from './components/MainContainer';
import WatchContainer from './components/WatchContainer';


const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Body />} >
          <Route path='/' element={<MainContainer />} />
          <Route path='/watch' element={<WatchContainer />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
function App() {

  return (
    <Provider store={store}>
      <div>
        <Header />
        <AppRouter/>
      </div>
    </Provider>
  );
}

export default App;
