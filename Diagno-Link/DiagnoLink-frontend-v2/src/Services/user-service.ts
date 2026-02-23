import { ForgotPassForm, LoginForm, SignupForm } from "../models/user";
import { myAxios, myAuthAxios } from "./helper";


export let isLoggedIn = false;

export const SignUp = (user: SignupForm) => {
    return myAxios.post("/user/signup", user).then((response) => response.data)
}

export const LogIn = (data: LoginForm) => {
    isLoggedIn = true
    return myAxios.post("/user/login", data).then((response) => response.data)
}

export const Profile = () => {
    return myAuthAxios.get("/user/profile").then((response) => response.data)
}

export const ForgotPass = (data: ForgotPassForm) => {
    return myAxios.post("/user/forgot-password", data).then(res => res.data)
}