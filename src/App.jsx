import './App.css'
import {routes} from './routes'
import { useRoutes } from 'react-router'

const App = () => {
  const routing = useRoutes(routes)
  return (
    <>
    {routing}
    </>
  );
};

export default App;