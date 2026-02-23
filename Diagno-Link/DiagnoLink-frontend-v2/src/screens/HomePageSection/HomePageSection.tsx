
import { JSX } from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";


export const HomePageSection = (): JSX.Element => {
    // Navigation menu items

    const navigate = useNavigate()

    const red = () => {
        navigate('/signup')
    }

    // Features data
    const features = [
        {
            title: "AI Symptom Analysis",
            subtitle: "AI Technology",
            link: '/doctor-recomendation',
            description:
                "Leverage cutting-edge AI to analyze symptoms and provide detailed insights to guide your healthcare decisions.",
            iconBg: "bg-[#f1f8fd]",
            iconUrl: "https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-28.png",
            iconUrls: [
                "https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-28.png",
                "https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-29.png",
                "https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-30.png",
                "https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-31.png",
                "https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-32.png",
                "https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-33.png",
                "https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-34.png",
            ],
        },
        {
            title: "Doctor Recommendations",
            subtitle: "Personalized Care",
            link: '/doctor-recomendation',
            description:
                "Receive tailored doctor recommendations based on your unique health profile and needs.",
            iconBg: "bg-[#eefdf3]",
            iconUrl: "https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-37.png",
            iconUrls: [
                "https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-37.png",
                "https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-38.png",
                "https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-39.png",
                "https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-40.png",
            ],
        },
        {
            title: "Nurse Appointment Booking",
            subtitle: "Data Security",
            link: "/about",
            description:
                "Appoints trustable nurse from your locality at your flexible working hours and payment accordingly",
            iconBg: "bg-[#fdf2f2]",
            iconUrl: "https://c.animaapp.com/m8bdnfq4CdVqdB/img/flat.png",
            iconUrls: [],
        },
    ];

    // Benefits data
    const benefits = [
        {
            title: "Time efficiency in healthcare",
            description:
                "Streamlining medical consultations and diagnostics, enabling timely treatment and improved health outcomes.",
            imageUrl: "https://c.animaapp.com/m8bdnfq4CdVqdB/img/image.png",
        },
        {
            title: "Personalized health insights",
            description:
                "Receive tailored health advice and proactive measures for your well-being.",
            imageUrl: "https://c.animaapp.com/m8bdnfq4CdVqdB/img/image-1.png",
        },
        {
            title: "Enhanced data security",
            description:
                "Safeguard your medical data with advanced security measures to prevent unauthorized access.",
            imageUrl: "https://c.animaapp.com/m8bdnfq4CdVqdB/img/image-2.png",
        },
    ];



    return (
        <div className="w-full bg-white shadow-[0px_3px_6px_#120f281f]">
            {/* Navigation Bar */}


            {/* Hero Section */}
            <section className="w-full h-[640px] relative">
                <div className="h-full bg-[url(https://c.animaapp.com/m8bdnfq4CdVqdB/img/image-18.png)] bg-cover bg-center relative">
                    <div className="absolute inset-0 bg-[#171a1f66]" />
                    <div className="relative z-10 max-w-screen-2xl mx-auto px-8 h-full flex flex-col justify-center">
                        <h1 className="text-white text-[64px] font-bold font-['Archivo',Helvetica] leading-[84px] max-w-[1176px]">
                            Unlock Your Health Insights with AI
                        </h1>
                        <p className="text-gray-100 text-2xl mt-6 max-w-[1176px]">
                            Explore personalized diagnosis and health management
                        </p>
                        <Button className="mt-8 bg-[#636ae8] text-white text-lg h-[52px] w-[137px] rounded-md" onClick={() => red()}>
                            Get Started
                        </Button>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="w-full py-24 bg-white">
                <div className="max-w-screen-2xl mx-auto px-8">
                    <h2 className="text-[64px] font-bold text-[#171a1f] text-center mb-16 font-['Inter',Helvetica]">
                        Features
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {features.map((feature, index) => (
                            <Card
                                key={index}
                                className="rounded-2xl border-gray-100 shadow-[0px_0px_1px_#171a1f12,0px_0px_2px_#171a1f1f]"
                            >
                                <Link to={feature.link}>
                                    <CardContent className="p-6 pt-14">
                                        <div
                                            className={`w-24 h-24 ${feature.iconBg} rounded-md mx-auto mb-12`}
                                        >

                                            <div className="relative w-12 h-12 top-6 left-6">
                                                {feature.iconUrls.length > 0 ? (
                                                    feature.iconUrls.map((url, i) => (
                                                        <img
                                                            key={i}
                                                            className="absolute"
                                                            alt={`Feature icon part ${i}`}
                                                            src={url}
                                                        />
                                                    ))
                                                ) : (
                                                    <div className="relative w-10 h-10 top-1 left-1 bg-[url(https://c.animaapp.com/m8bdnfq4CdVqdB/img/flat.png)] bg-[100%_100%]" />
                                                )}
                                            </div>

                                        </div>

                                        <h3 className="text-2xl font-bold text-[#171a1f] mb-4 font-['Inter',Helvetica]">
                                            {feature.title}
                                        </h3>

                                        <p className="text-sm text-[#6e7787] mb-4 font-['Inter',Helvetica]">
                                            {feature.subtitle}
                                        </p>

                                        <p className="text-sm text-[#171a1f] mb-8 font-['Inter',Helvetica]">
                                            {feature.description}
                                        </p>

                                        <div className="w-11 h-11 bg-[#f2f2fd] rounded-[22px] border border-transparent flex items-center justify-center">
                                            <div className="relative w-[26px] h-[26px]">
                                                <div className="relative w-[18px] h-3 top-[7px] left-1">
                                                    <div className="relative w-[19px] h-3.5 -top-px -left-px">
                                                        <img
                                                            className="absolute w-[18px] h-0.5 top-1.5 left-px"
                                                            alt="Arrow icon"
                                                            src={`https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-${26 + index * 5}.png`}
                                                        />
                                                        <img
                                                            className="absolute w-2 h-3.5 top-0 left-0"
                                                            alt="Arrow icon"
                                                            src={`https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-${27 + index * 5}.png`}
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Link>
                            </Card>
                        ))}
                    </div>

                    <div className="flex justify-center mt-20">
                        <Button className="bg-[#636ae8] text-white text-lg h-[52px] w-[268px] rounded-2xl">
                            Explore features
                        </Button>
                    </div>
                </div>
            </section >

            {/* Benefits Section */}
            < section className="w-full py-24 bg-white" >
                <div className="max-w-screen-2xl mx-auto px-8">
                    <div className="space-y-10">
                        {benefits.map((benefit, index) => (
                            <div key={index} className="flex items-start gap-5">
                                <img
                                    className="w-[60px] h-[60px]"
                                    alt={benefit.title}
                                    src={benefit.imageUrl}
                                />
                                <div>
                                    <h3 className="text-2xl font-normal text-black mb-3 font-['Archivo',Helvetica]">
                                        {benefit.title}
                                    </h3>
                                    <p className="text-base text-[#565e6c] max-w-[400px] font-['Inter',Helvetica]">
                                        {benefit.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section >

            {/* CTA Section */}
            < section className="w-full py-24 bg-white shadow-[0px_0px_1px_#171a1f12,0px_0px_2px_#171a1f1f]" >
                <div className="max-w-screen-2xl mx-auto px-8">
                    <div className="bg-[#636ae8] rounded-2xl overflow-hidden flex">
                        <div className="w-1/2 p-16">
                            <h2 className="text-5xl font-bold text-white mb-16 font-['Archivo',Helvetica] leading-[68px]">
                                Join DiagnoLink Today!
                            </h2>
                            <p className="text-lg text-white mb-16">
                                Unlock the potential of advanced diagnostics at your fingertips.
                                Download the app now to revolutionize your healthcare
                                experience.
                            </p>
                            <Button
                                variant="outline"
                                className="bg-[#f2f2fd] text-[#636ae8] border-transparent text-lg h-[52px] w-36 rounded-md"
                            >
                                Join for free
                            </Button>
                        </div>
                        <div className="w-1/2">
                            <img
                                className="h-full w-full object-cover"
                                alt="Healthcare professionals"
                                src="https://c.animaapp.com/m8bdnfq4CdVqdB/img/image-50.png"
                            />
                        </div>
                    </div>
                </div>
            </section >
        </div >
    );
};
