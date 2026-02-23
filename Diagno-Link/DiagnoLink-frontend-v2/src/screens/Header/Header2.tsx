import { JSX } from "react"
import { Button } from "../../components/ui/button"
import { Tabs, TabsTrigger, TabsList } from "../../components/ui/tabs"

const Header2 = (): JSX.Element => {
    return (
        <header className="w-full h-14 bg-white shadow-sm border-b">
            <div className="container mx-auto flex items-center justify-between h-full px-6">
                <div className="flex items-center">
                    <div className="w-9 h-9">
                        <div className="relative w-8 h-[31px]">
                            <img
                                className="absolute w-4 h-5 top-2 left-4"
                                alt="Group"
                                src="https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-43.png"
                            />
                            <img
                                className="absolute w-[23px] h-[22px] top-2 left-0"
                                alt="Group"
                                src="https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-44.png"
                            />
                            <img
                                className="absolute w-2.5 h-3 top-0 left-[11px]"
                                alt="Group"
                                src="https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-45.png"
                            />
                        </div>
                    </div>
                    <span className="ml-4 font-['Archivo'] text-[28px] leading-[42px]">
                        DiagnoLink
                    </span>
                </div>

                <Tabs defaultValue="doctor-recommendations" className="w-[478px]">
                    <TabsList className="w-full bg-transparent">
                        <TabsTrigger
                            value="symptom-analysis"
                            className="data-[state=inactive]:bg-transparent data-[state=inactive]:text-[#565e6c] data-[state=active]:bg-transparent"
                        >
                            Symptom Analysis
                        </TabsTrigger>
                        <TabsTrigger
                            value="doctor-recommendations"
                            className="data-[state=active]:bg-transparent data-[state=active]:text-[#636ae8] data-[state=active]:font-bold data-[state=active]:border-b-2 data-[state=active]:border-[#636ae8] data-[state=active]:rounded-none"
                        >
                            Doctor Recommendations
                        </TabsTrigger>
                        <TabsTrigger
                            value="patient-records"
                            className="data-[state=inactive]:bg-transparent data-[state=inactive]:text-[#565e6c] data-[state=active]:bg-transparent"
                        >
                            Patient Records
                        </TabsTrigger>
                    </TabsList>
                </Tabs>

                <div className="flex items-center gap-4">
                    <Button
                        variant="outline"
                        className="h-9 border-[#636ae8] text-[#636ae8]"
                    >
                        <div className="w-4 h-4 mr-2">
                            <div className="relative w-[9px] h-3 top-0.5 left-1">
                                <div className="h-3">
                                    <div className="relative w-2.5 h-[13px] bg-[url(https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-49.png)] bg-[100%_100%]">
                                        <img
                                            className="absolute w-[3px] h-[3px] top-0.5 left-1"
                                            alt="Group"
                                            src="https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-50.png"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                        Book Appointment
                    </Button>
                    <Button className="h-9 bg-[#636ae8] text-white">
                        <div className="w-4 h-4 mr-2">
                            <div className="relative w-[7px] h-3 top-0.5 left-[5px]">
                                <div className="relative h-3">
                                    <div className="absolute w-0.5 h-0.5 top-2.5 left-0.5">
                                        <img
                                            className="absolute w-px h-px top-0 left-0"
                                            alt="Group"
                                            src="https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-46.png"
                                        />
                                        <img
                                            className="absolute w-0.5 h-0.5 top-0 left-0"
                                            alt="Group"
                                            src="https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-47.png"
                                        />
                                    </div>
                                    <img
                                        className="absolute w-[7px] h-2.5 top-0 left-0"
                                        alt="Group"
                                        src="https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-48.png"
                                    />
                                </div>
                            </div>
                        </div>
                        Help
                    </Button>
                </div>
            </div>
        </header>
    )
}

export default Header2
