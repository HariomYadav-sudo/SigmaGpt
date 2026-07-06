import "./Sidebar.css";
import { useContext, useEffect } from "react";
import { MyContext } from "../MyContext.jsx";
import {v1 as uuidv1} from "uuid";


function Sidebar(){
  const {allThreads, setAllThreads, currThreadId, setNewChat, setPrompt, setReply, setCurrThreadId,setPrevChats} = useContext(MyContext);

  const getAllThreads = async () => {
    try {
   const response = await fetch("http://localhost:8080/api/thread");
   const res = await response.json();
   const filteredData = res.map(thread => ({threadId: thread.threadId, title: thread.title}));
      console.log(filteredData);
      setAllThreads(filteredData);
      //threadId,title
    }
    catch(err){
      console.log(err);
    }
  };

  useEffect(() => {
    getAllThreads();
  }, []);

    

      const createNewChat = () => {
        setNewChat(true);
        setPrompt("");
        setReply(null); //reply coming from backend so it can be object or string or number
        setCurrThreadId(uuidv1());
        setPrevChats([]);
      }
      
      const changeThread = async (newThreadId) => {
          setCurrThreadId(newThreadId);

          try{
            const response = await  fetch(`http:localhost:8080/api/thread/${newThreadId}`);
            const res = await response.json(); 
            console.log(res);
          } catch(err){
            console.log(err);
          }
      }


    return(
   <div className="sidebar">
    {/* new chat button */}
    <button onClick={createNewChat}>
        <img src="src/assets/blacklogo.png" alt="gpt logo" className="logo"></img>
       <span><i className="fa-solid fa-pen-to-square"></i></span>
    </button>

    {/* history */}

    <ul className="history">
     {
      allThreads?.map((thread,idx) => (
        <li key={idx}
        onClick={() => changeThread(thread.threadId)}>{thread.title}</li>
      ))
     }
      
      
    </ul>

      {/* sign */}
     <div className="sign">
        <p>By ApnaCollege &hearts;</p>
     </div>

   </div>
    )
}
    export default Sidebar;
