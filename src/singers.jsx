import './App.css'

export default function Singers({singer,id}){

    const styleType = {
    color: 'red',
    border: '2px solid green',
    borderRadius: '10px',
    margin: '10px'
  }

    return (
        <div style={styleType} className='singers'>
            <li>name: {singer.name}</li>
            <li>age: {singer.age}</li>
        </div>
    )
}