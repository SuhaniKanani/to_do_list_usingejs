const express=require('express');
const path=require('path');
const port =3000;
const app=express();

app.set('view engine', 'ejs')

app.use(express.urlencoded());

const data=[{
    note:"abc"
}]

app.get('/',(req,res)=>{

    return res.render('home',{data});
})

app.post('/add', (req,res)=>{
    data.push(req.body);

    return res.redirect("/");
})

app.post('/update/:pId',(req,res)=>{

    let pId = req.params.pId;

    data[pId] = req.body;

    return res.redirect('/');
})

app.get('/edit/:pId',(req,res)=>{

    let pId = req.params.pId;

    let person = data[pId];

    return res.render('update',{person,pId});
})


app.get('/delete/:pId',(req,res)=>{
    console.log(req.params.pId);
    data.splice(req.params.pId,1);
    return res.redirect('/');
})

app.listen(port, (error)=>{
    if(error){
        console.log("There is Error", error);
        return false;
    }

    console.log("server is run on port", port);
})

