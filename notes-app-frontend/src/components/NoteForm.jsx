import {useState}from "react";

export default function NoteForm({refresh}){
    const[title ,setTitle]=useState("");
    const[content,setContent]=useState("");
    const handlSubmit=async(e)=>{
        e.preventDefault();

        const newNote={
            title,
            content,
            favourite:false,
            tags:"",
        };
        await addNote(newNote);

        setTitle("");
        setContent("");
        refresh();
    };
    return(
        <form onSubmit={handlSubmit}>
            <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e)=>setTitle(e.target.value)}
                required
            />
            <br/><br/>
            <textarea

                placeholder="Content"
                value={content}
                onChange={(e)=>setContent(e.target.value)}
                required
            />
            <br/><br/>
            <button type="submit">Add Note</button>
        </form>
    );
}