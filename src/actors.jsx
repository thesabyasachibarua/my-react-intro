import './App.css';

export default function Actors({name}){
    return (
        <div style={
            {fontWeight: 'bold'}
        } className='actors'>
            name: {name}
        </div>
    )
}