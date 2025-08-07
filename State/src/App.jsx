 import { useState } from 'react'; // ✅ Import useState
import './App.css';
 import Counter from './Counter.jsx';
import Like from './Like';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>This is State</h1>
      <Counter />
      {/* <Like /> */}
    </>
  );
}

export default App;
