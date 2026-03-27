const swaggerJsdoc=require("swagger-jsdoc")
const options={
    definition:{
        openapi:"3.0.0",
        info:{
            title:"Node Express MongoDB REST API",
            version:"1.0.0",
            description:"This is a RESTful API built with Node.js, Express, and MongoDB"
        },
        servers:[
            {
                url:"http://localhost:1208"
            }
        ],
        components:{
            securitySchemes:{
                BearerAuth:{
                    type:"http",
                    scheme:"bearer",
                    bearerFormat:"JWT",
                    description:"Enter your JWT token in the format: Bearer <token>"
                }
            }
        },
        security:[
            {
                BearerAuth:[]
            }
        ]
    },
    apis:["./routes/*.js"]
}
 
const swaggerdocs=swaggerJsdoc(options)
module.exports=swaggerdocs