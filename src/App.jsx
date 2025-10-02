
import './App.css'
import ToDo from './todo';
import Actors from './actors';
import Singers from './singers';

function App() {
  const time = 50;

  const actors = ['SRK','Akshay','Amir'];

  const singers = [
    {id:1,name:"Arijit Singh",age:36},
    {id:2,name:"Vishal Sharma",age:28},
    {id:3,name:"Sherya Ghoshal",age:33}
  ]

  return (
    <>
      <h1>Exploring React</h1>
      <Device name="iphone 17" brand="Apple"></Device>
      <Device name="S25 Ultra" brand="Samsung"></Device>
      {/* <ToDo task="revise react more"
        isDone={true}
        time={time}></ToDo>
      <ToDo task="Finish JS" isDone={false}></ToDo>
      <ToDo task="take a shower" isDone={true} time="100"></ToDo> */}

      {
        actors.map(actor => <Actors name={actor}></Actors>)
      }

      {
        singers.map(singer => <Singers singer={singer} key={singer.id}></Singers>)
      }

    </>
  )
}

function Device(props) {
  // console.log(props)

  const styleType = {
    color: 'red',
    border: '2px solid green',
    borderRadius: '10px',
    margin: '10px'
  }

  return (
    <div style={{
      color: 'white',
      border: '3px solid red',
      borderRadius: '10px',
      margin: '10px'
    }}>
      <p>Name: {props.name}</p>
      <p>Brand: {props.brand}</p>
    </div>
  )
}

function Player({ name, runs }) {
  return (
    <div className='devices'>
      <h3>Name: {name}</h3>
      <p>Runs: {runs}</p>
    </div>
  )
}

export default App
