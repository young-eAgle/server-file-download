import { Router } from "express";
import path from "path";
import fs from "fs";


/*  ==================================>>>>>> ( Setting Router Files  ) <<<<<<=========================   */


// Update to point to your directory object path
const UPLOAD_DIR = 'D:\\Oracle21c\\app\\homes\\OraDB21Home1\\pdb_backup\\QHSE_FILES';

const router = Router();



router.get("/", (req, res) => {
    res.send("File Download Api is working fine");
})

function actualName(fileName){

    let cleanedName = fileName.split("/").slice(-1)[0];

    return cleanedName;
}




router.get("/download",(req,res)=>{

    const {studentId, fileName} = req.query;

    if (!fileName || fileName === 'NoFile') {
        return res.status(400).send("Invalid file name");
    }

   let formattedName = actualName(fileName);

    // const filePath = path.join(UPLOAD_DIR,studentId,formattedName);
    const filePath = path.join(UPLOAD_DIR,formattedName);

    console.log("Attempting to download file at path:", filePath);
    // const fileName = req.query.fileName;
    // const filePath = path.join(UPLOAD_ID,fileName);

    if(!fs.existsSync(filePath)){

        return res.status(404).send("File not found");
    }
    res.download(filePath, fileName ,(error)=>{
        if(error){
            res.status(500).send("Server Error While downloading file");
        }
    });
});




export default router;
