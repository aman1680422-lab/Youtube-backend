const asyncHandler = (requestHandler) => {
    (req, res, next) => {
        Promise
        .resolve(requestHandler(req, res, next))
        .catch((error) => next(error))
    }
}





export { asyncHandler }

















/* not commonly used 
const asyncHandler= (fn) => async (req, res, next) => {
    try {
       await fn(req,res,next)    //await is used to wait for the promise to resolve or reject
    } catch (error) {
        res.status(error.code||500).json({
            success: false,
            message: error.message
        })
    }
}       //passing a function into another async function

*/