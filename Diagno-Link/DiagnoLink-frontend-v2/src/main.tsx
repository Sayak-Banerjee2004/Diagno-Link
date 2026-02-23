import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { HomePageSection } from './screens/HomePageSection/HomePageSection.tsx'
import { RouterProvider } from 'react-router-dom'
import SignupPage from './screens/signup/SignUp.tsx'
import LoginPage from './screens/LoginPage/LoginPage.tsx'
import About from './screens/About/About.tsx'
import Contacts from './screens/Contacts/Contacts.tsx'
import Services from './screens/ServicesPage/Services.tsx'
import { MedicalRecordsSection } from './screens/MedicalRecordsSection/MedicalRecordsSection.tsx'
import { SymptomCheckerSection } from './screens/SymptomCheckerSection/SymptomCheckerSection.tsx'
import { DoctorListSection } from './screens/DoctorListSection/DoctorListSection.tsx'
import { AppointmentSection } from './screens/AppointmentSection/AppointmentSection.tsx'
import DoctorProfilePage from './screens/ProfilePage/DoctorProfilePage.tsx'
import { ToastContainer } from 'react-toastify'
import PatientTable from './screens/ProfilePage/PatientProfilePage.tsx'
import MakeAppointment from './screens/MakeAppointment/MakeAppointment.tsx'
import ForgotPassword from './screens/ForgotPassword/ForgotPassword.tsx'
import DoctorSignupPage from './screens/signup/DoctorSignUp.tsx'
import Patient from './screens/Patients/patient.tsx'
import { NurseAppointmentSection } from './screens/NurseAppointment/NurseAppoitment.tsx'
import MakeNurseAppointment from './screens/MakeAppointment/MakeNurseAppointment.tsx'
import NotFound from './screens/NotFount.tsx'
import MentalHealthSupport from './screens/OnlineCouncelling/OnlineCouncelling.tsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        path: '',
        element: <HomePageSection />
      },
      {
        path: '/about',
        element: <About />
      },
      {
        path: '/contacts',
        element: <Contacts />
      },
      {
        path: '/services',
        element: <Services />
      },
      {
        path: '/patients',
        element: <MedicalRecordsSection />
      },
      {
        path: '/symptom-analysis',
        element: <SymptomCheckerSection />
      },
      {
        path: '/doctor-recomendation',
        element: <DoctorListSection />
      },
      {
        path: '/appointment',
        element: <AppointmentSection />
      },
      {
        path: '/nurse-appointment',
        element: <NurseAppointmentSection />
      },
      {
        path: '/create-nurse-appointment/:email',
        element: <MakeNurseAppointment />
      },
      {
        path: '/doctor-profile',
        element: <DoctorProfilePage />
      },
      {
        path: '/patient-profile',
        element: <PatientTable />
      },
      {
        path: `/create-appointment/:email`,
        element: <MakeAppointment />
      },
      {
        path: `/patients/:email`,
        element: <Patient />
      },
      {
        path: `/online-councelling`,
        element: <MentalHealthSupport />
      },
    ]
  },
  {
    path: '/signup',
    element: <SignupPage />
  },
  {
    path: '/login',
    element: <LoginPage />
  },
  {
    path: '/forgot-pass',
    element: <ForgotPassword />
  },
  {
    path: '/doctor-signup',
    element: <DoctorSignupPage />
  },
  {
    path: `/*`,
    element: < NotFound />
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ToastContainer />
    <RouterProvider router={router} />
  </StrictMode>,
)
