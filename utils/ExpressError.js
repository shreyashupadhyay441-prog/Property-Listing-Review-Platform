//basically we are making extra folder because code should be easy to understand
class ExpressError extends Error{
    constructor(statusCode, message){
        super();
        this.statusCode = statusCode;
        this.message = message;
    }
}
module.exports = ExpressError;