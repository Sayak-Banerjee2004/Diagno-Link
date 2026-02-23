import { Card } from "../../components/ui/card"
import { Button } from "../../components/ui/button"
import { CardContent } from "../../components/ui/card"
import { useState, useEffect } from "react";
import { inter } from "../../models/user";
import { defaultImg, myAuthAxios } from "../../Services/helper";
import { useNavigate } from "react-router-dom";

const Patients = () => {

    const navigate = useNavigate();



    const [patients, setPatients] = useState<inter[]>([])


    useEffect(() => {
        const getPosts = async () => {
            myAuthAxios.get("/user/get").then((res) => setPatients(res.data))
        }

        getPosts()
    }, [])


    const red = (email: string) => {
        navigate(`/patients/${email}`)
    }


    return (
        <section className="w-full py-24 px-[132px]">
            <h2 className="font-['Archivo',Helvetica] text-[32px] leading-[48px] text-center text-[#171a1f] mb-12">
                Patients Records
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {patients.map((doctor, index) => (
                    <Card key={index} className="w-full shadow-sm">

                        <CardContent className="p-4">
                            <img
                                className="w-full h-[244px] object-cover mb-4"
                                alt={`${doctor.name} profile`}
                                src={defaultImg}
                            />
                            <h3 className="font-['Inter',Helvetica] font-bold text-base leading-[26px] text-[#171a1f]">
                                {doctor.name}
                            </h3>
                            <p className="font-['Inter',Helvetica] text-sm leading-[22px] text-[#9095a0] mb-4">
                                {doctor.email}
                            </p>

                            <Button
                                variant="outline"
                                className="w-full border-[#636ae8] text-[#636ae8]"
                                onClick={() => { red(doctor.email) }}
                            >
                                View Details
                            </Button>

                        </CardContent>

                    </Card>


                ))}
            </div>
        </section>
    )
}

export default Patients
