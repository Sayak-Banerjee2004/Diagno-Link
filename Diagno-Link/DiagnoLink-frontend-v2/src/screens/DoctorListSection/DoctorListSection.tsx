import { JSX, useEffect, useState } from "react";
import { Button } from "../../components/ui/button";
import { CardContent } from "../../components/ui/card";
import { defaultImg, myAuthAxios } from "../../Services/helper";
import { useNavigate } from "react-router-dom";
import { inter } from "../../models/user";
import { motion } from "framer-motion";

export const DoctorListSection = (): JSX.Element => {
    const navigate = useNavigate();
    const [doctors, setDoctors] = useState<inter[]>([]);

    useEffect(() => {
        myAuthAxios.get("/doctor/get").then((res) => setDoctors(res.data));
    }, []);

    const red = (val: string) => {
        navigate(val);
    };

    return (
        <section className="w-full bg-gradient-to-br from-white-500 to-blue-300 min-h-screen p-10">
            <h2 className="text-4xl font-bold text-center text-black mb-16 drop-shadow-lg">
                Doctor Profiles
            </h2>

            <div className="flex flex-wrap justify-center gap-10">
                {doctors.map((doctor) => (
                    <motion.div
                        key={doctor._id}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-[350px] bg-white shadow-xl rounded-2xl overflow-hidden transform transition-all hover:shadow-2xl"
                    >
                        <CardContent
                            className="p-6 cursor-pointer hover:bg-gray-100"
                            onClick={() => red(`/create-appointment/${doctor.email}`)}
                        >
                            <img
                                className="w-full h-56 object-cover rounded-lg shadow-md"
                                alt={`Photo of ${doctor.name}`}
                                src={defaultImg}
                            />
                            <h3 className="mt-4 text-xl font-semibold text-gray-900">{doctor.name}</h3>
                            <p className="text-sm text-gray-600">Email: {doctor.email}</p>
                            <p className="text-sm text-gray-600">Contact: {doctor.contactNumber}</p>
                            <p className="text-sm text-gray-600">Age: {doctor.age}</p>
                            <Button className="w-full mt-4 bg-blue-500 text-white hover:bg-blue-600 transition-all">
                                View More
                            </Button>
                        </CardContent>
                    </motion.div>
                ))}
            </div>

            <section className="w-full py-24">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="w-full bg-gradient-to-r from-indigo-500 to-pink-500 rounded-2xl p-10 flex items-center justify-between shadow-xl"
                    >
                        <div>
                            <h2 className="text-4xl font-bold text-white mb-4">
                                Book Your Appointment Now
                            </h2>
                            <p className="text-lg text-white max-w-lg">
                                Don't wait to get the care you deserve. Schedule a consultation
                                with our top-rated doctors today and take a step towards better
                                health.
                            </p>
                            <Button onClick={() => red("/appointment")} className="mt-6 px-6 py-3 bg-white text-indigo-600 font-semibold text-lg rounded-lg shadow-md hover:bg-gray-100">
                                Join for Free
                            </Button>
                        </div>
                        <img
                            className="w-1/3 rounded-xl shadow-lg"
                            alt="Medical professionals"
                            src="https://c.animaapp.com/m8bdnfq4CdVqdB/img/image-50-1.png"
                        />
                    </motion.div>
                </div>
            </section>
        </section>
    );
};
