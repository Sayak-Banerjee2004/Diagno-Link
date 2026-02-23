
import { JSX } from 'react'
import './Contacts.css'

const Contacts = (): JSX.Element => {
    return (
        <>
            {/* <!-- Hero Section --> */}
            <div className="container">
                <div className="hero">
                    <h2>Welcome to AI Healthcare</h2>
                    <p>Your trusted partner in AI-powered healthcare solutions. We help you find the right doctor, book appointments, and manage your health effortlessly.</p>
                </div>

                {/* <!-- Features Section --> */}
                <h2>Our Features</h2>
                <div className="features">
                    <div className="feature">
                        <i className="fas fa-stethoscope"></i>
                        <h3>Symptom Analysis</h3>
                        <p>Our AI analyzes your symptoms and creates a detailed summary for the doctor.</p>
                    </div>
                    <div className="feature">
                        <i className="fas fa-calendar-check"></i>
                        <h3>Appointment Booking</h3>
                        <p>Book appointments with recommended doctors based on your location and availability.</p>
                    </div>
                    <div className="feature">
                        <i className="fas fa-user-md"></i>
                        <h3>Doctor Recommendations</h3>
                        <p>Get recommendations for the best doctors based on your condition.</p>
                    </div>
                    <div className="feature">
                        <i className="fas fa-file-medical"></i>
                        <h3>Patient Summary</h3>
                        <p>Doctors receive a detailed summary of your symptoms, saving time during consultations.</p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Contacts
