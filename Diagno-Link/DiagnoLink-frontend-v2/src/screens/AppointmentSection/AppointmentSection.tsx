import { JSX } from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { inter } from "../../models/user";
import { defaultImg, myAuthAxios } from "../../Services/helper";

export const AppointmentSection = (): JSX.Element => {
    const navigate = useNavigate()
    // Doctor data for mapping
    // const doctors = [
    //     {
    //         name: "Dr. Johnson",
    //         specialty: "Cardiologist",
    //         image: "https://c.animaapp.com/m8bdnfq4CdVqdB/img/image-20-6.png",
    //     },
    //     {
    //         name: "Dr. Lee",
    //         specialty: "Dermatologist",
    //         image: "https://c.animaapp.com/m8bdnfq4CdVqdB/img/image-20-7.png",
    //     },
    //     {
    //         name: "Dr. Brown",
    //         specialty: "Neurologist",
    //         image: "https://c.animaapp.com/m8bdnfq4CdVqdB/img/image-20-8.png",
    //     },
    //     {
    //         name: "Dr. Smith",
    //         specialty: "Orthopedic",
    //         image: "https://c.animaapp.com/m8bdnfq4CdVqdB/img/image-20-9.png",
    //     },
    //     {
    //         name: "Dr. White",
    //         specialty: "Pediatrician",
    //         image: "https://c.animaapp.com/m8bdnfq4CdVqdB/img/image-20-10.png",
    //     },
    //     {
    //         name: "Dr. Miller",
    //         specialty: "Psychiatrist",
    //         image: "https://c.animaapp.com/m8bdnfq4CdVqdB/img/image-20-11.png",
    //     },
    //     {
    //         name: "Dr. Davis",
    //         specialty: "Gastroenterologist",
    //         image: "https://c.animaapp.com/m8bdnfq4CdVqdB/img/image-20-12.png",
    //     },
    //     {
    //         name: "Dr. Wilson",
    //         specialty: "Endocrinologist",
    //         image: "https://c.animaapp.com/m8bdnfq4CdVqdB/img/image-20-13.png",
    //     },
    // ];

    // Time slots data
    // const timeSlots = [
    //     { time: "09:00 - 11:00", selected: false },
    //     { time: "11:30 - 12:30", selected: true },
    //     { time: "13:30 - 14:30", selected: false },
    //     { time: "15:00 - 16:00", selected: false },
    //     { time: "16:30 - 17:30", selected: false },
    //     { time: "17:30 - 18:30", selected: false },
    //     { time: "19:00 - 20:00", selected: false },
    //     { time: "20:00 - 21:00", selected: false },
    // ];

    // Days of the week
    const weekDays = [
        { day: "MON", date: "16" },
        { day: "TUE", date: "17" },
        { day: "WED", date: "18" },
        { day: "THU", date: "19" },
        { day: "FRI", date: "20" },
        { day: "SAT", date: "21" },
        { day: "SUN", date: "22" },
    ];

    // Clinic locations
    const clinics = [
        {
            name: "The SkinWise Clinic",
            address: "3726 West Avenue, San Antonio, TX 78213",
            image: "https://c.animaapp.com/m8bdnfq4CdVqdB/img/image-3.png",
        },
        {
            name: "Clear Mountain Dermatology",
            address: "2075 Clear Mountain Avenue, Asheville, NC 28801",
            image: "https://c.animaapp.com/m8bdnfq4CdVqdB/img/image-4.png",
        },
        {
            name: "Tucson Dermatology Clinic",
            address: "3030 North Country Club Road, Tucson, AZ 85716",
            image: "https://c.animaapp.com/m8bdnfq4CdVqdB/img/image-5.png",
        },
    ];

    const [doctors, setDoctors] = useState<inter[]>([])



    useEffect(() => {
        const getPosts = async () => {
            myAuthAxios.get("/doctor/get").then((res) => setDoctors(res.data))
        }

        getPosts()
    }, [])

    const red = (email: string) => {
        navigate(`/create-appointment/${email}`)
    }


    return (
        <section className="w-full bg-white shadow-md">


            {/* Hero Section */}
            <section className="w-full h-[640px] relative">
                <div className="relative h-[640px] bg-[url(https://c.animaapp.com/m8bdnfq4CdVqdB/img/image-18-1.png)] bg-cover bg-center">
                    <div className="absolute w-full h-full top-0 left-0 bg-[#171a1f66]" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                        <h2 className="font-['Archivo',Helvetica] font-bold text-[64px] leading-[84px] text-center mb-6">
                            Schedule with Ease
                        </h2>
                        <p className="font-['Inter',Helvetica] text-2xl leading-9 text-center mb-8 max-w-[1176px]">
                            Effortlessly manage your appointments with DiagnoLink.
                        </p>
                        <Button onClick={() => {
                            navigate("/appointment")
                        }} className="bg-[#636ae8] text-white text-lg px-5 py-[11px] h-[52px]">
                            Get Started
                        </Button>
                    </div>
                </div>
            </section>

            {/* Doctor Selection Section */}
            <section className="w-full py-24 px-[132px]">
                <h2 className="font-['Archivo',Helvetica] text-[32px] leading-[48px] text-center text-[#171a1f] mb-12">
                    Select Your Doctor
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {doctors.map((doctor, index) => (
                        <Card key={index} className="w-full shadow-sm">
                            <CardContent className="p-4" onClick={() => { red(doctor.email) }}>
                                <img
                                    className="w-full h-[244px] object-cover mb-4"
                                    alt={`${doctor.name} profile`}
                                    src={defaultImg}
                                />
                                <h3 className="font-['Inter',Helvetica] font-bold text-base leading-[26px] text-[#171a1f]">
                                    {doctor.name}
                                </h3>
                                <p className="font-['Inter',Helvetica] text-sm leading-[22px] text-[#9095a0] mb-4">
                                    {doctor.specialities}
                                </p>
                                <Button
                                    variant="outline"
                                    className="w-full border-[#636ae8] text-[#636ae8]"
                                >
                                    Select
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </section>

            {/* Appointment Time Section */}
            <section className="w-full py-24 px-[132px]">
                <h2 className="font-['Archivo',Helvetica] text-[32px] leading-[48px] text-center text-[#171a1f] mb-12">
                    Choose Appointment Time
                </h2>
                <div className="max-w-[830px] mx-auto">
                    <div className="flex justify-between mb-6">
                        {weekDays.map((day, index) => (
                            <div
                                key={index}
                                className="font-['Inter',Helvetica] text-base leading-[26px]"
                            >
                                {day.day} {day.date}
                            </div>
                        ))}
                    </div>

                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <Button
                                variant="outline"
                                className="w-[360px] h-9 border-[#636ae8] text-[#636ae8] rounded-[10px]"
                            >
                                09:00 - 11:00
                            </Button>
                            <span className="font-['Inter',Helvetica] text-[#565e6c] text-base leading-[26px]">
                                Unavailable
                            </span>
                        </div>

                        <div className="flex justify-between items-center gap-[85px]">
                            <Button className="w-[360px] h-9 bg-[#636ae8] text-white rounded-[10px]">
                                11:30 - 12:30
                            </Button>
                            <Button
                                variant="outline"
                                className="w-[360px] h-9 border-[#636ae8] text-[#636ae8] rounded-[10px]"
                            >
                                13:30 - 14:30
                            </Button>
                        </div>

                        <div className="flex justify-between items-center gap-[85px]">
                            <Button
                                variant="outline"
                                className="w-[360px] h-9 border-[#636ae8] text-[#636ae8] rounded-[10px]"
                            >
                                15:00 - 16:00
                            </Button>
                            <Button
                                variant="outline"
                                className="w-[360px] h-9 border-[#636ae8] text-[#636ae8] rounded-[10px]"
                            >
                                16:30 - 17:30
                            </Button>
                        </div>

                        <div className="flex justify-between items-center gap-[85px]">
                            <Button
                                variant="outline"
                                className="w-[360px] h-9 border-[#636ae8] text-[#636ae8] rounded-[10px]"
                            >
                                17:30 - 18:30
                            </Button>
                            <Button
                                variant="outline"
                                className="w-[360px] h-9 border-[#636ae8] text-[#636ae8] rounded-[10px]"
                            >
                                19:00 - 20:00
                            </Button>
                        </div>

                        <Button
                            variant="outline"
                            className="w-full h-9 border-[#636ae8] text-[#636ae8] rounded-[10px]"
                        >
                            20:00 - 21:00
                        </Button>
                    </div>

                    <div className="mt-12 flex justify-center">
                        <Button className="w-[200px] h-[52px] bg-[#636ae8] text-white text-lg rounded-[10px]">
                            Confirm
                        </Button>
                    </div>
                </div>
            </section>

            {/* Location Selection Section */}
            <section className="w-full py-24 px-[132px]">
                <h2 className="font-['Archivo',Helvetica] text-[32px] leading-[48px] text-center text-[#171a1f] mb-12">
                    Select Location
                </h2>

                <div className="space-y-12">
                    {clinics.map((clinic, index) => (
                        <div key={index} className="flex justify-between items-center">
                            <div className="py-[63px]">
                                <h3 className="font-['Archivo',Helvetica] text-2xl leading-9 text-black mb-3">
                                    {clinic.name}
                                </h3>
                                <p className="font-['Inter',Helvetica] text-base leading-[26px] text-[#565e6c]">
                                    {clinic.address}
                                </p>
                            </div>
                            <img
                                className="w-[300px] h-[200px] object-cover"
                                alt={`${clinic.name} location`}
                                src={clinic.image}
                            />
                        </div>
                    ))}
                </div>
            </section>

            {/* Confirmation Section */}
            <section className="w-full py-24 px-[132px]">
                <Card className="w-full mx-auto bg-[#fafafb] p-6">
                    <CardContent className="flex flex-col items-center justify-center py-12">
                        <h2 className="font-['Archivo',Helvetica] font-bold text-5xl text-[#636ae8] leading-[68px] text-center mb-8">
                            Confirm Appointment
                        </h2>
                        <div className="font-['Inter',Helvetica] text-lg leading-7 text-[#171a1f] text-center mb-12">
                            Dr. Emily Carter, Cardiologist
                            <br />
                            Time: 3:00 PM, March 15, 2024
                            <br />
                            Location: 123 Health St., Suite 200, Wellness City
                        </div>
                        <Button className="bg-[#636ae8] text-white text-lg px-5 py-[11px] h-[52px] w-[108px]">
                            Confirm
                        </Button>
                    </CardContent>
                </Card>
            </section>
        </section>
    );
};
