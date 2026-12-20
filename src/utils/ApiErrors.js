
//defining format of apiErrors
class ApiError extends Error{
    constructor(
        stausCode,
        message= "Something went wrong",
        errors = [],
        stack= ""
    ){
        super(message)       //overriding message through super keyword
        this.statusCode = stausCode    //overiding statuscode
        this.data= null
        this.message= message
        this.success= false
        this.errors= errors

        if(stack){
            this.stack= stack
        }else{
            Error.captureStackTrace(this, this.constructor)
        }
    }
}        // a custom class apiError inherits inbuild class Error

export { ApiError }