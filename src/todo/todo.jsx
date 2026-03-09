import './todo.css'
import Modal from 'react-bootstrap/Modal';
import { useState,useEffect} from 'react';
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
export default function Todo(){
    const [tasks,setTasks]=useState([]);
      const[taskInput,setTaskInput]=useState('');
      const [editModeVisible,setEditModeVisible]=useState(false);
      const [currentEditId,setCurrentEditId]=useState(null);
      const [editInput, setEditInput] = useState('');
    
      //Load tasks from local storage when the component mounts
      useEffect(()=>{
        const storedTasks=JSON.parse(localStorage.getItem('task')) || [];
        setTasks(storedTasks);
      },[]);
    
      //Save tasks when component did update
      useEffect(()=>{
        localStorage.setItem('task',JSON.stringify(tasks));
      },[tasks]);
    
      const handleDisplay=()=>{
        if(taskInput.trim()===''){
          alert('Please write some task.')
        }
        else{
          //Add the new task to the tasks array
          const newTask={
            id:Date.now(),
            task:taskInput};
          setTasks([...tasks,newTask]);
          //Clear the input field
          setTaskInput('');
        }
      }
    
      const handleDelete=(id)=>{
        //Filter tasks
        const updatedTasks=tasks.filter(task=> task.id!==id);
        setTasks(updatedTasks);
      }
    
      const openEditModal=(id)=>{
        setEditModeVisible(true);
        const taskToEdit = tasks.find((task) => task.id === id);
        setEditInput(taskToEdit.task);
        setCurrentEditId(id);
      }
    
      const handleEditTask = () => {
        if (editInput.trim() === '') {
          alert('Task cannot be empty.');
          return;
        }
        const updatedTasks = tasks.map((task) =>
          task.id === currentEditId ? { ...task, task: editInput } : task
        );
        setTasks(updatedTasks);
        setEditModeVisible(false);
        setEditInput('');
      };
    
      const closeModal=()=>{
        setEditModeVisible(false);
      }
    
      return(
        <>
        <h1 className='style1'>My To-Do List</h1>
        <textarea id="textarea" maxLength="60" placeholder="Enter your task!" value={taskInput} onChange={(event)=> setTaskInput(event.target.value)}></textarea>
    
        <button id="add" className='style1' onClick={handleDisplay}>Add a Task</button>
    
        {tasks.length>0 &&(
        <div id="container">
          <ul>
            {tasks.map((item)=>(
              <li key={item.id} >
                {item.task}
                  <button className='button' style={{backgroundColor:"red"}} onClick={()=>handleDelete(item.id)}>
                    <MdDelete />
                  </button>
                  <button className='button' style={{backgroundColor:"navy"}} onClick={()=> openEditModal(item.id)}>
                    <FaEdit/>
                  </button>
              </li>
            ))}
          </ul>
        </div>
        )}
    
        <Modal show={editModeVisible} onHide={closeModal} >
        <Modal.Header closeButton>
          <Modal.Title>Update Todo Task</Modal.Title>
        </Modal.Header>

        <Modal.Body>
              <textarea id="editTaskarea" value={editInput} onChange={(event)=>setEditInput(event.target.value)}></textarea>    
        </Modal.Body>

        <Modal.Footer>
          <button className='button' onClick={closeModal} style={{backgroundColor:"red",marginLeft:'0px'}}>Cancel</button>

          <button className='button' onClick={handleEditTask} style={{backgroundColor:"navy",marginLeft:'10px'}}>Save</button>
        </Modal.Footer>
      </Modal>
    
    </>
  )
}



