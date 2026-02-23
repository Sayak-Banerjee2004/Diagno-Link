import { SignupForm } from "../models/user"
import { myAxios } from "./helper"

export const doctorSignUp = (user: SignupForm) => {
    return myAxios.post("/doctor/signup", user).then((response) => response.data)
}