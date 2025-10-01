import Note from "../models/Note.js"


export async function getAllNotes (req, res) {
     try {
          const notes = await Note.find().sort({createdAt:-1});
          res.status(200).json(notes)
          } catch (error) {
          console.error("Error in getAllNotes Controller")
          
          res.status(500).json({message:"Internal Server Error"})
          }
}


export async function getNoteById (req,res) {
     try {
          
          const note = await Note.findById(req.params.id);
          if(!note) return res.status(404).json({message:"Note Not found"})
          
          res.status(200).json(note)

     } catch (error) {
           console.error("Error in getNoteById controller", error);
          res.status(500).json({ message: "Internal Server error"})
     }
   
}

export async function createNote (req,res) {
     try {
          const {title, content} = req.body
          const note = new Note({title,   content});

          const savedNote = await note.save();
          res.status(201).json(savedNote)
     } catch (error) {
          console.error("Error in createNote controller", error);
          res.status(500).json({ message: "Internal server Error"});  
     }
}

export async function updateNote (req, res) {
     try {
         const { title, content } = req.body;
         const updateNote = await Note.findByIdAndUpdate(req.params.id,{title,content},{
          new:true
         });
         if(!updateNote) return res.status(404).json({message:"Note not Find"})
         res.status(200).json({message:"Note updated Successfully!"})
     } catch (error) {
          console.error("Error in updateNote controller", error);
          res.status(500).json({ message: "Internal server Error"}); 
     }
}

export async function deleteNote (req, res) {
     try {
     //     const {title, content} = req.body
         const deleteNote = await Note.findByIdAndDelete(req.params.id, {
          new:true
         }); 
         if(!deleteNote) return res.status(404).json({message:"Note not find"})

         res.status(200).json({message:"Note Deleted Successfully!"})

     } catch (error) {
          console.error("Error in DeleteNote controller", error);
          res.status(500).json({ message: "Internal Server error"})
     }
}

