import Card from './component/Card';
import profilePic from './assets/profile-pic.jpeg';
import './App.css'

function App() {
  return (
    <div className="App">
    <Card
     image={profilePic}
     name="Amna Mehmood"
     description="Frontend Developer" 
    />
    </div>
  );
}

export default App;
