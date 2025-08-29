import {BrowserRouter, Route, Routes} from 'react-router-dom';
//import ServiceCard from './components/ServiceCard';
import ServiceList from './components/ServiceList';

const App = () => {

return (
  <BrowserRouter>
   <Routes>
        <Route path="/" element={<ServiceList />} />
        <Route path="/service-list" element={<ServiceList />} />
      </Routes>
  </BrowserRouter>
);
};

export default App;