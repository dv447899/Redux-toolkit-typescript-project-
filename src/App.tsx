import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './app/store';
import DarkModeTheme from './components/DarkModeTheme';
import AppRoutes from './routes/AppRoutes';
import './App.css';

function App(): React.JSX.Element {
  return (
    <Provider store={store}>
      <DarkModeTheme />
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </Provider>
  );
}

export default App;
