import { JSX } from 'react'
import './Services.css'

const Services = (): JSX.Element => {
    return (
        <>

            {/* <!-- Hero Section --> */}
            <div className="container">
                <div className="hero">
                    <h2>Our Services</h2>
                    <p>AI Healthcare provides a seamless experience for patients and doctors. Our AI-powered platform helps you find the right doctor, book appointments, and manage your health effortlessly.</p>
                </div>

                {/* <!-- Services Section --> */}
                <div className="services">
                    <div className="service">
                        <i className="fas fa-stethoscope"></i>
                        <h3>Symptom Analysis</h3>
                        <p>Our AI analyzes your symptoms and creates a detailed summary for the doctor.</p>
                    </div>
                    <div className="service">
                        <i className="fas fa-calendar-check"></i>
                        <h3>Appointment Booking</h3>
                        <p>Book appointments with recommended doctors based on your location and availability.</p>
                    </div>
                    <div className="service">
                        <i className="fas fa-user-md"></i>
                        <h3>Doctor Recommendations</h3>
                        <p>Get recommendations for the best doctors based on your condition.</p>
                    </div>
                    <div className="service">
                        <i className="fas fa-file-medical"></i>
                        <h3>Patient Summary</h3>
                        <p>Doctors receive a detailed summary of your symptoms, saving time during consultations.</p>
                    </div>
                </div>

                {/* <!-- Login Buttons --> */}
                <div className="login-buttons">
                    <a href="patient-login.html"><i className="fas fa-user"></i> Patient Login</a>
                    <a href="doctor-login.html"><i className="fas fa-user-md"></i> Doctor Login</a>
                </div>
            </div>
        </>
    )
}

export default Services
