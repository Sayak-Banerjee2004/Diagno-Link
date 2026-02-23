import React, { useState } from "react";
import { myAuthAxios } from "../../Services/helper";
import { useEffect } from "react";
import { inter } from "../../models/user";
import { useParams } from "react-router-dom";
import { CardContent } from "../../components/ui/card";







const Patient: React.FC = () => {

    const [profileData, setProfileData] = useState<inter>();

    const { email } = useParams();
    const getProfileData = () => {
        return myAuthAxios.post(`/user/patients/${email}`)
    }

    useEffect(() => {
        getProfileData().then((res) => {
            console.log(res.data);

            setProfileData(res.data)
        })
            .catch(err => err.messae)
    })
    return (
        <div className="p-10 mx-auto bg-white rounded-xl shadow-lg space-y-6">
            <h2 className="text-2xl font-semibold text-gray-700">User Profile</h2>
            <CardContent className="p-6 bg-gray-100 rounded-lg text-lg">
                <h3 className="text-xl font-medium mb-4">Profile Details</h3>
                <p><strong>Name:</strong> {profileData?.name}</p>
                <p><strong>Age:</strong> {profileData?.age}</p>
                <p><strong>Email:</strong> {profileData?.email}</p>
                <p><strong>Gender:</strong> {profileData?.gender}</p>
                <p><strong>Contact:</strong> {profileData?.contactNumber}</p>
            </CardContent>
            <CardContent>
                <h2 className="text-xl font-semibold mb-2 text-gray-800">Appointment Details</h2>
                {profileData?.appointments.map((appointment, index) => (
                    <div key={index} className=" mx-auto bg-white shadow-lg rounded-xl p-6 border border-gray-200">

                        <div className="space-y-2">
                            <div className="row">
                                <div className="col">
                                    <p className="text-gray-700"><strong>Patient:</strong> {appointment.patientName}</p>
                                    <p className="text-gray-700"><strong>Email:</strong> {appointment.patientEmail}</p>
                                    <p className="text-gray-700"><strong>Contact:</strong> {appointment.patientContactNumber}</p>
                                    <p className="text-gray-700"><strong>Location:</strong> {appointment.location}</p>



                                </div>
                                <div className="col">
                                    <p className="text-gray-700"><strong>Doctor:</strong> {appointment.doctorName}</p>
                                    <p className="text-gray-700"><strong>Email:</strong> {appointment.doctorEmail}</p>
                                    <p className="text-gray-700"><strong>Contact:</strong> {appointment.doctorContactNumber}</p>
                                    <p className="text-gray-700"><strong>Date:</strong> {appointment.date}</p>
                                </div>
                            </div>

                        </div>
                    </div>
                ))}
            </CardContent>
        </div>

    );
};

export default Patient;
