import db from "./db.js";
import { v4 as uuidv4 } from "uuid";


export const creatStudent =async (req,res)=>{
const {studentName,email}=req.body;
const sql = "INSERT INTO students (_id, studentName, email) VALUES (?,?,?)";
const id = uuidv4();
db.query(sql, [id, studentName, email], (err, result) => {

    if(err){
        return res.json({message:"error in creat students",error:err})
    }
    res.json({message:'students created successfully',data:result})
})
}

export const getstudents =async(req,res)=>{
    const sql = "SELECT * FROM students";
    db.query(sql, (err, result) => {

        if(err){
             console.error("SQL Error:", err); 
            return res.json({message:"error in get students",error:err})
        }
        res.json({message:'students retrieved successfully',data:result})
    })
}

export const Updatestudents = async (req, res) => {
  const id = req.params.id;   // UUID from URL
  const { studentName, email } = req.body;

  const sql = "UPDATE students SET studentName=?, email=? WHERE _id=?";

  try {
    // Wrap db.query in a Promise
    const result = await new Promise((resolve, reject) => {
      db.query(sql, [studentName, email, id], (err, rows) => {
        if (err) return reject(err);
        resolve(rows);
      });
    });

    // If no row updated → wrong ID
    if (result.affectedRows === 0) {
      return res.json({ message: "No student found with this ID" });
    }

    res.json({
      message: "student updated successfully",
      data: result,
    });

  } catch (error) {
    console.error("Update Error:", error);
    res.json({
      message: "error in update students",
      error: error,
    });
  }
};

 