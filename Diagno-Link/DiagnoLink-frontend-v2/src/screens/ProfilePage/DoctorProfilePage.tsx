import { useEffect, useState } from "react";
import { myAuthAxios } from "../../Services/helper";

export default function DoctorProfilePage() {



    const [profileData, setProfileData] = useState({
        name: "",
        email: "",
        age: "",
        contactNumber: "",
        sex: "",
        location: "",
        appointments: [{
            patientName: "",
            doctorName: ""
        }],
    });


    const getProfileData = () => {
        return myAuthAxios.get('/user/profile')
    }

    useEffect(() => {
        getProfileData().then(res => {
            setProfileData({
                name: res.data.name,
                email: res.data.email,
                age: res.data.age,
                contactNumber: res.data.contactNumber,
                sex: res.data.gender,
                location: res.data.location,
                appointments: [{
                    patientName: res.data.name,
                    doctorName: res.data.name
                }],
            })
            console.log(res.data)
        }).catch(err => err.messae)
    }, [])

    return (



        <div className="min-h-screen flex flex-col items-center bg-gray-100 p-6">
            <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-2xl">
                <div className="flex items-center space-x-4">
                    <img
                        src="path-to-user-image.jpg"
                        alt="User Profile"
                        className="w-24 h-24 rounded-full border-4 border-blue-500"
                    />
                    <div>
                        <h1 className="text-2xl font-bold">{ }</h1>
                        <p className="text-gray-600">{profileData.location}</p>
                    </div>
                </div>

                <div className="mt-6">
                    <h2 className="text-xl font-semibold border-b pb-2 mb-4">Profile Details</h2>
                    <div className="space-y-3">
                        <p><strong>Email:</strong> johndoe@example.com</p>
                        <p><strong>Phone:</strong> +123 456 7890</p>
                        <p><strong>Location:</strong> San Francisco, CA</p>
                    </div>
                </div>

                <div className="mt-6">
                    <h2 className="text-xl font-semibold border-b pb-2 mb-4">Skills</h2>
                    <div className="flex flex-wrap gap-2">
                        {['React', 'TypeScript', 'Node.js', 'Tailwind CSS'].map(skill => (
                            <span key={skill} className="bg-blue-100 text-blue-600 px-3 py-1 rounded-lg text-sm">
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="mt-6">
                    <h2 className="text-xl font-semibold border-b pb-2 mb-4">Experience</h2>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Senior Developer at TechCorp (2020 - Present)</li>
                        <li>Frontend Developer at WebSolutions (2017 - 2020)</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}