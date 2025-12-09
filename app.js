import express from "express"

const app = express()

app.use(express.json())

const filme = [
    {
        isbn:1,
        titulo_livro:"Java - Como programar"
    }
]

function buscarFilme(id){
    return filme.findIndex(livro => {
        return filme.id === Number(id)
    })
//
}

app.get("/", (req,res) => {
    res.status(200).send("filmes netflix")
})

app.get("/filme", (req,res) => {
    res.status(200).json(filme)
})

app.get("/filme/:id", (req,res) =>{
    const index = buscarFilme(req.params.id)
    res.status(200).json(filme[index])
})

app.post("/Filme", (req,res) => {
   filme.push(req.body)
    res.status(200).json(filme)
})//

app.put("/filme/:id", (req,res) =>{
    const index = buscarFilme(req.params.id)

    filme[index].nome = req.body.nome

    res.status(201).json(filme[index])
})

app.delete("/filme/:id", (req,res) =>{
    const index = buscarLivro(req.params.id)
    filme.splice(index, 1)
    res.status(200).json(filme)
})

export default app