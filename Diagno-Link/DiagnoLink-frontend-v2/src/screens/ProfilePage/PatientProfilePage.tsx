import React, { useState } from "react";
import { myAuthAxios } from "../../Services/helper";
import { useEffect } from "react";
import { inter } from "../../models/user";

// interface TableProps {
//     headers: string[];
//     data: (string | number)[][];
// }



// const Table: React.FC<TableProps> = ({ headers, data }) => {
//     return (
//         <div className="overflow-x-auto">
//             <table className="min-w-full border border-gray-300">
//                 <thead>
//                     <tr className="bg-gray-200">
//                         {headers.map((header, index) => (
//                             <th key={index} className="py-2 px-4 border-b border-gray-300 text-left">
//                                 {header}
//                             </th>
//                         ))}
//                     </tr>
//                 </thead>
//                 <tbody>
//                     {data.map((row, rowIndex) => (
//                         <tr key={rowIndex} className="border-b border-gray-300">
//                             {row.map((cell, cellIndex) => (
//                                 <td key={cellIndex} className="py-2 px-4">
//                                     {cell}
//                                 </td>
//                             ))}
//                         </tr>
//                     ))}
//                 </tbody>
//             </table>
//         </div>
//     );
// };





const PatientTable: React.FC = () => {

    const [profileData, setProfileData] = useState<inter>();


    const getProfileData = () => {
        return myAuthAxios.get('/user/profile')
    }

    useEffect(() => {
        getProfileData().then((res) => setProfileData(res.data)).catch(err => err.messae)
    }, [])
    return (
        <div className="p-6 max-w-3xl mx-auto space-y-6">
            <h2 className="text-xl font-bold">{profileData?.name}</h2>
            <p>Age: {profileData?.age}</p>
            <p>Gender: {profileData?.gender}</p>
            <p>Contact: {profileData?.contactNumber}</p>

            <h3 className="text-lg font-semibold">Medical History</h3>


            <h3 className="text-lg font-semibold">Upcoming Appointments</h3>


            <h3 className="text-lg font-semibold">Prescriptions</h3>
            {/* <Table
                headers={["Medication", "Dosage"]}
                data={profileData.prescriptions.map(med => [med.name, med.dosage])}
            /> */}
        </div>
    );
};

export default PatientTable;
