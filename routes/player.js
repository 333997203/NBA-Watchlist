let express = require('express');
let router = express.Router();
let mongoose = require('mongoose');

// connect my router with my model
let Player = require('../models/player');

/* Read Operation */
router.get('/',async(req,res,next) => {
    try{
        const Playerlist = await Player.find();
        res.render('Players/list',{
            title:'NBA Watchlist',
            Playerlist:Playerlist
        })
    }
    catch(err){
        console.log(err);
        res.render('Players/list',{
            error:'Error on Server'
        })
    }
})
/* Create Operation */
/*GET OPERATION*/
router.get ('/add', async(req,res,next)=>{
    try{
        res.render('Players/add', {
            title: 'Add Player'
        });
    }
    catch(err)
    {
        console.error(err);
        res.render('Players/list',{
            error:'Error on Server'
        })
    }
});
/* Post Operation*/
router.post('/add', async (req, res, next)=>{
    console.log(req.body);
    try{
        let newPlayer = Player({
            "playername": req.body.playername,
            "team": req.body.team,
            "position": req.body.position,
            "jerseynumber": req.body.jerseynumber,
            "pointspergame": req.body.pointspergame
        });
        await Player.create(newPlayer).then(()=>{
            res.redirect('/players')
        });
    }
    catch(err){
          console.log(err);
        res.render('Players/list',{
            error:'Error on Server'
        })
    }
})
/* Update Operation */
router.get('/edit/:id', async(req,res,next) =>{
    try{
        const id= req.params.id;
        const playerToEdit = await Player.findById(id);
        res.render('Players/edit', {
            title:'Edit Player',
            Player: playerToEdit
        })
    }
    catch(err){
        console.error(err);
        next(err);
    }
})

/* Post Operation*/
router.post('/edit/:id', async (req, res, next)=>{
    try{
        let id =req.params.id;
        let updatedPlayer = Player({
            "_id": id,
            "playername": req.body.playername,
            "team": req.body.team,
            "position": req.body.position,
            "jerseynumber": req.body.jerseynumber,
            "pointspergame": req.body.pointspergame
        })
        await Player.findByIdAndUpdate(id,updatedPlayer).then (()=>{
            res.redirect('/players')
        });
    }
        catch(err)
        {
            console.error(err);
            res.render('Players/list',{
                error:'Error on Serevr'})
        }
    });
/* Delete Operation */
router.get('/delete/:id', async(req,res,next)=>{
    try {
        let id = req.params.id;
       await Player.deleteOne({_id:id}).then(()=>{
            res.redirect('/players');
        });
    }
    
    catch(err)
    {
        console.error(err);
        next(err);
    }
});
module.exports = router;