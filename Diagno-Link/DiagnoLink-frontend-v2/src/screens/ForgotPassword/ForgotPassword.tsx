import { useForm } from "react-hook-form";
import { Card, CardContent } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/lebel";
import { ForgotPassForm, LoginForm } from "../../models/user";
import { ForgotPass } from "../../Services/user-service";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function ForgotPassword() {

    const navigate = useNavigate()

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginForm>();



    const onSubmit = (data: ForgotPassForm) => {
        console.log("Login Data:", data);
        ForgotPass(data).then((resp) => {
            console.log(resp.message)
            toast(resp.messae)
            navigate('/login')

        }).catch((errors) => {
            console.log(errors.message)
            toast(errors.message)
        })
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <Card className="w-96 p-6 shadow-lg rounded-lg bg-white">
                <CardContent>
                    <h2 className="text-2xl font-bold mb-4">ForgotPassword</h2>
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        <div>
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                {...register("email", { required: "Email is required" })}
                            />
                            {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
                        </div>
                        <div>
                            <Label htmlFor="password">Password</Label>
                            <Input
                                id="password"
                                type="password"
                                {...register("password", { required: "Password is required", minLength: { value: 6, message: "Password must be at least 6 characters" } })}
                            />
                            {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
                        </div>
                        <Button type="submit" className="w-full">Login</Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
