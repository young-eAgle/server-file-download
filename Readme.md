https://download-file-kbla0hru6-asif-razas-projects-f7efaa57.vercel.app/api
-- Vercel URL 


window.open(
        "http://localhost:5001/api/download?studentId=" +
            encodeURIComponent(studentId) +
            "&fileName=" +
            encodeURIComponent(fileName)
    );



    app.use(
  cors({
    origin: "*",
    methods: "GET , POST",
    allowedHeaders: "Content-Type",
  })
);