//defining structure for apiResponse

class ApiResponse {
    constructor(statusCode, data, message= "Success"){
        this.statusCode= statusCode
        this.data= data
        this.message= message
        this.success= statusCode < 400
    }        //what to send in response
}