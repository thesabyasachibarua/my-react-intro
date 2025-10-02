// conditional rendering 1
export default function ToDo({task,isDone,time = 0}){

    if(isDone === true){
        return <li>Task: {task} Duration: {time}</li>
    }
    else{
        return <li>Pending Task: {task} Duration: {time}</li>
    }
}

// 
