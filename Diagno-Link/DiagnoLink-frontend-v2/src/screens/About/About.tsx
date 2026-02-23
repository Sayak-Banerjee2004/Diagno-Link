import { JSX } from 'react'
import './About.css'

const About = (): JSX.Element => {
    return (
        <>
            <div className="container">

                <div className="section">
                    <h2>Welcome to DiagnoLink</h2>
                    <p>
                        DiagnoLink is an innovative platform designed to revolutionize the way patients and doctors interact. Our AI-powered system helps patients describe their symptoms, generates a summary of their condition, and recommends the best doctors based on their location and availability. This saves time for both patients and doctors, ensuring a seamless healthcare experience.
                    </p>
                </div>

                {/* <!-- Features Section --> */}
                <div className="section">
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

                <div className="section">
                    <h2>Our Team</h2>
                    <p>
                        AI Healthcare is proudly run by a team of passionate 2nd-year CSE students from Guru Nanak Institute of Technology, Kolkata. Meet the team:
                    </p>
                    <div className="team">
                        <div className="team-member">
                            <img src="https://via.placeholder.com/100" alt="Nowrin Parveen" />
                            <h3>Nowrin Parveen</h3>
                            <p>Co-Founder</p>
                        </div>
                        <div className="team-member">
                            <img src="https://via.placeholder.com/100" alt="Tiyasha Sen" />
                            <h3>Tiyasha Sen</h3>
                            <p>Co-Founder</p>
                        </div>
                        <div className="team-member">
                            <img src="https://via.placeholder.com/100" alt="Satyam Kundu" />
                            <h3>Satyam Kundu</h3>
                            <p>Co-Founder</p>
                        </div>
                        <div className="team-member">
                            <img src="https://via.placeholder.com/100" alt="Niladri Sarkar" />
                            <h3>Niladri Sarkar</h3>
                            <p>Co-Founder</p>
                        </div>
                        <div className="team-member">
                            <img src="https://via.placeholder.com/100" alt="Rudrojyoti Manna" />
                            <h3>Rudrojyoti Manna</h3>
                            <p>Co-Founder</p>
                        </div>
                    </div>
                </div>

                <div className="buttons">
                    <a href="#"><i className="fas fa-user"></i> Patient Login</a>
                    <a href="#"><i className="fas fa-user-md"></i> Doctor Login</a>
                </div>
            </div>
        </>
    )
}

export default About
