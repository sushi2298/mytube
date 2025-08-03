import { Provider } from 'react-redux';
import './App.css';
import Body from './components/Body';
import Header from './components/Header';
import store from './utils/store';
import { BrowserRouter, Route, Routes } from 'react-router';
import MainContainer from './components/MainContainer';
import WatchContainer from './components/WatchContainer';
import SearchResults from './components/SearchResults';


const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Body />} >
          <Route path='/' element={<MainContainer />} />
          <Route path='/watch' element={<WatchContainer />} />
          <Route path='/results' element={<SearchResults />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
function App() {

  return (
    <Provider store={store}>
      <AppRouter/>
    </Provider>
  );
}

export default App;
