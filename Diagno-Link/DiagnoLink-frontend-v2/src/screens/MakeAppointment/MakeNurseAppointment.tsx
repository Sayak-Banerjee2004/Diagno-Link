import React, { useState } from "react";
import { toast } from "react-toastify";
import { myAuthAxios } from "../../Services/helper";
import { useParams } from "react-router-dom";

const MakeNurseAppointment: React.FC = () => {


    const { email } = useParams();

    const [formData, setFormData] = useState({
        date: ""
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };
    const handleSubmit = (e: React.FormEvent) => {


        e.preventDefault();
        console.log("Form Data Submitted:", formData);
        myAuthAxios.post(`/user/create-nurse-appointment/${email}`, formData).then(res => {
            toast(res.data.messae)
            console.log(res.data);

        }).catch(err =>
            toast(err.message)
        )
    };

    return (
        <div className="flex justify-center items-center h-screen bg-gray-100">
            <form className="bg-white p-6 rounded-lg shadow-md w-96" onSubmit={handleSubmit}>
                <h2 className="text-2xl font-bold mb-4">Make Appointment</h2>


                <input type="date" name="date" placeholder="Appointment date" value={formData.date} onChange={handleChange} className="w-full p-2 mb-2 border rounded" required />
                <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded">Submit</button>
            </form>
        </div>
    );
};

export default MakeNurseAppointment











{/* <div className="flex justify-center items-center h-screen bg-gray-100">
            <form className="bg-white p-6 rounded-lg shadow-md w-96" onSubmit={handleSubmit}>
                <h2 className="text-2xl font-bold mb-4">Signup</h2>
                <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} className="w-full p-2 mb-2 border rounded" required />
                <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} className="w-full p-2 mb-2 border rounded" required />
                <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} className="w-full p-2 mb-2 border rounded" required />
                <input type="number" name="age" placeholder="Age" value={formData.age} onChange={handleChange} className="w-full p-2 mb-2 border rounded" required />
                <input type="text" name="contactNumber" placeholder="Contact Number" value={formData.contactNumber} onChange={handleChange} className="w-full p-2 mb-2 border rounded" required />
                <select name="sex" value={formData.sex} onChange={handleChange} className="w-full p-2 mb-2 border rounded" required>
                    <option value="">Select Sex</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                </select>
                <input type="text" name="location" placeholder="Location" value={formData.location} onChange={handleChange} className="w-full p-2 mb-2 border rounded" required />
                <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded">Sign Up</button>
            </form>
        </div> */}