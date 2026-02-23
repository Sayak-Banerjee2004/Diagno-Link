import { JSX } from "react";
import { Button } from "../../components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import './Header.css'

const Header = (): JSX.Element => {
    const navigate = useNavigate()

    const navItems = [
        { name: "Symptom Analysis", active: true, to: "/symptom-analysis" },
        { name: "Doctor Recommendations", active: false, to: "/doctor-recomendation" },
        { name: "Patient Records", active: false, to: "/patients" },
        { name: "Contact", active: false, to: "/contacts" },
        { name: "About", active: true, to: "/about" },
        { name: "SignUp", active: true, to: "/signup" },
        { name: "Login", active: true, to: "/login" },
        { name: "Online Counselling", active: true, to: "/online-councelling" }
    ];

    const red = () => {
        navigate("/appointment")
    }
    return (
        <>
            <header className="w-full h-14 shadow-[0px_0px_1px_#171a1f12,0px_0px_2px_#171a1f1f] header">
                <div className="max-w-screen-2xl mx-auto flex items-center justify-between h-full px-6">
                    {/* Logo */}
                    <div className="flex items-center">
                        <div className="w-9 h-9 relative">
                            <div className="w-8 h-[31px] relative mt-1 ml-0.5">
                                <img
                                    className="absolute w-4 h-5 top-2 left-4"
                                    alt="DiagnoLink Logo Part"
                                    src="https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-10.png"
                                />
                                <img
                                    className="absolute w-[23px] h-[22px] top-2 left-0"
                                    alt="DiagnoLink Logo Part"
                                    src="https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-11.png"
                                />
                                <img
                                    className="absolute w-2.5 h-3 top-0 left-[11px]"
                                    alt="DiagnoLink Logo Part"
                                    src="https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-12.png"
                                />
                            </div>
                        </div>
                        <Link to={"/"}>
                            <span className="ml-4 font-['Archivo',Helvetica] text-[28px] leading-[42px] text-black">
                                DiagnoLink
                            </span>
                        </Link>
                    </div>

                    {/* Navigation Menu */}
                    <nav className="flex h-full">
                        {navItems.map((item, index) => (

                            <div
                                key={index}
                                className={`h-full flex items-center px-3 relative ${item.active ? "font-bold; text-[#ffffff]" : "text-[#ffffff]"
                                    }`}
                            >
                                <Link to={item.to}>
                                    <span className="text-sm font-['Inter',Helvetica] item">
                                        {item.name}
                                    </span>
                                </Link>
                            </div>

                        ))}
                    </nav>

                    {/* Action Buttons */}
                    <div className="flex items-center space-x-4 item">
                        <Button
                            onClick={() => red()}
                            variant="outline"
                            className="h-9 border-[#858ae0] text-[#ffffff] rounded-[10px] item"
                        >
                            <div className="w-4 h-4 mr-2">
                                <div className="relative w-[9px] h-3 top-0.5 left-1">
                                    <div className="relative w-2.5 h-[13px] bg-[url(https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-16.png)] bg-[100%_100%]">
                                        <img
                                            className="absolute w-[3px] h-[3px] top-0.5 left-1"
                                            alt="Calendar Icon"
                                            src="https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-17.png"
                                        />
                                    </div>
                                </div>
                            </div>
                            Book Appointment

                        </Button>

                        {/* <Button className="h-9 bg-[#636ae8] rounded-[10px] item">
                            <div className="w-4 h-4 mr-2">
                                <div className="relative w-[7px] h-3 top-0.5 left-[5px]">
                                    <div className="relative h-3">
                                        <div className="absolute w-0.5 h-0.5 top-2.5 left-0.5">
                                            <img
                                                className="absolute w-px h-px top-0 left-0"
                                                alt="Help Icon Part"
                                                src="https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-13.png"
                                            />
                                            <img
                                                className="absolute w-0.5 h-0.5 top-0 left-0"
                                                alt="Help Icon Part"
                                                src="https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-14.png"
                                            />
                                        </div>
                                        <img
                                            className="absolute w-[7px] h-2.5 top-0 left-0"
                                            alt="Help Icon Part"
                                            src="https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-15.png"
                                        />
                                    </div>
                                </div>
                            </div>
                            Help
                        </Button>

                        <Link to={"/patient-profile"}>
                            <Button className="h-9 bg-[#636ae8] rounded-[10px]">
                                <div className="w-4 h-4 mr-2">
                                    <div className="relative w-[7px] h-3 top-0.5 left-[5px]">
                                        <div className="relative h-3">
                                            <div className="absolute w-0.5 h-0.5 top-2.5 left-0.5">
                                                <img
                                                    className="absolute w-px h-px top-0 left-0"
                                                    alt="Help Icon Part"
                                                    src="https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-13.png"
                                                />
                                                <img
                                                    className="absolute w-0.5 h-0.5 top-0 left-0"
                                                    alt="Help Icon Part"
                                                    src="https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-14.png"
                                                />
                                            </div>
                                            <img
                                                className="absolute w-[7px] h-2.5 top-0 left-0"
                                                alt="Help Icon Part"
                                                src="https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-15.png"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </Button>
                        </Link> */}
                    </div>
                </div>
            </header>
        </>
    )
}

export default Header
