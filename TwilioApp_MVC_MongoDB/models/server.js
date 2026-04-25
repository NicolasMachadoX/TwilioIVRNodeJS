const express = require('express');
const twilio = require("twilio");
const bodyParser = require('body-parser');



class Server{

    constructor(){

        this.app = express();
        this.port = process.env.PORT

        this.middlewares()
        this.path = {

            calls: "/call",
            audios: "/audio"
       
     
        }

      

        this.routes()


    }


   
   
    middlewares(){
        this.app.use(express.json())
        this.app.use(bodyParser.urlencoded({ extended: false }));
    }

   
    routes(){
     
        this.app.use(this.path.calls, require('../routes/routesCall.js'));
        this.app.use(this.path.audios, require('../routes/routesAudios.js'));
      
      

    }


    listen(){
        this.app.listen(this.port, ()=>{
            console.log(`Server it's running in the port: ${this.port}`);
        })
    }





}

module.exports = Server;