import { useState } from 'react';
import './App.css';
import ContactUs from './pages/ContactUs';

function App() {
  const [count, setCount] = useState(0);

  return (
      <div>
        <ContactUs/>
      </div>
  );
}

export default App;
