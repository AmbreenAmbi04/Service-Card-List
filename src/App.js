import React from 'react';
import {Route, Routes} from 'react-router-dom';
import ServiceCard from './components/ServiceCard';
import ServiceList from './components/ServiceList';

const App = () => {

return (
      <Routes>
        <Route path="/" element={<ServiceList />} />
        <Route path="/" element={<ServiceCard />} />
      </Routes>
);
};

export default App;