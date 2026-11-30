const validator=require('validator')

const validateSignupData=(req)=>{
    const {firstName,lastName,emailId,password}=req.body

    if(!firstName || !lastName){
        throw new Error("please enter valid name")
    }else if(!validator.isEmail(emailId)){
        throw new Error("please enter valid email")
    }else if(!validator.isStrongPassword(password)){
        throw new Error("please enter a strong password")
    }
}

const validateLoginData=(req)=>{
    const{emailId,password}=req.body

    if(!validator.isEmail(emailId)){
        throw new Error("please enter a valid email")
    }else if(!validator.isStrongPassword(password)){
        throw new Error("please enter a strong password")
    }
}

const validateEditData=(req)=>{
    const validEditField=["firstName","lastName","gender","age","about","skills","photoUrl"];

    const validEdit=Object.keys(req.body).every(item=>validEditField.includes(item));

    return validEdit;
}

module.exports={
    validateSignupData,validateLoginData,validateEditData
}