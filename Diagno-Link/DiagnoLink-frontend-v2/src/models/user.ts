export interface SignupForm {
    name: string;
    email: string;
    password: string;
}

export interface LoginForm {
    email: string;
    password: string;
}

export interface ForgotPassForm {
    email: string;
    password: string;
}


export interface Patient {
    _id: string
    name: string;
    age: number;
    gender: string;
    contact: string;
    medicalHistory: string[];
    appointments: { date: string; doctor: string }[];
    prescriptions: { name: string; dosage: string }[];
}


export interface inter {
    _id: string,
    name: string,
    gender: string,
    age: string,
    specialities: string,
    location: string,
    email: string,
    password: string,
    contactNumber: string,
    role: string,
    status: string,
    appointments: appoinment[],
}


export interface appoinment {
    patientName: string,
    patientEmail: string,
    patientContactNumber: string,
    location: string,
    doctorName: string,
    doctorEmail: string,
    doctorContactNumber: string,
    date: string
}

