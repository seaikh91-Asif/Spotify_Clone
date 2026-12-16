const musicModel = require("../models/music.model")

async function createMusic(req, res){
    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({message: "Unauthorized"})
    }

    try {
        const decode = await jwt.verify(token, process.env.JWT_SECRETS);

        if(decode.role !== "artist"){
            return res.status(403).json({message: "You don't have access to create music"});
        }

        const {title} = req.body;
        const file = req.file;

        // Validate file existence and type
if (!file) {
    return res.status(400).json({ message: "No file uploaded" });
}

 // Validate MIME type
 const allowedTypes = ['audio/mpeg', 'audio/wav', 'audio/mp3'];
 if (!allowedTypes.includes(file.mimetype)) {
     return res.status(400).json({ message: "Invalid file type" });
}

 // Validate size (Multer already enforces 10MB limit) // limit hit//   
 if (file.size > 10 * 1024 * 1024) {
     return res.status(400).json({ message: "File too large" });
}

 // For simplicity, use a placeholder URI
        const uri = file ? `http://localhost:3000/uploads/${file.filename}` : 'no file';

        return res.status(201).json({ message: "Music created", music: { title, uri } });
    } catch (error) {
        return res.status(401).json({ message: "Unauthorized" });
    }
}

// this is working part of the this api after this the next --- api is going to build
// this is working part of the this api after this the next --- api is going to build
// this is working part of the this api after this the next --- api is going to build
// this is working part of the this api after this the next --- api is going to build
// this is working part of the this api after this the next --- api is going to build
// this is working part of the this api after this the next --- api is going to build
// this is working part of the this api after this the next --- api is going to build