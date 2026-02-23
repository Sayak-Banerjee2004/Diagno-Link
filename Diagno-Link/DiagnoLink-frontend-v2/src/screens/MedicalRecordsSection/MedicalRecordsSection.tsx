import { InfoIcon } from "lucide-react";
import { JSX } from "react";
import { Button } from "../../components/ui/button";
import Patients from "../Patients/Patients";

export const MedicalRecordsSection = (): JSX.Element => {
    // Data for medical history cards


    return (
        <div className="w-full bg-white shadow-md">


            {/* Secure Access Section
            <section className="w-full py-24 flex justify-center">
                <div className="w-[400px]">
                    <h2 className="font-['Archivo',Helvetica] text-[32px] text-center text-[#171a1f] leading-[48px] mb-[72px]">
                        Secure Access
                    </h2>

                    <div className="mb-[24px]">
                        <label className="block text-black font-normal text-base mb-2">
                            Username
                        </label>
                        <Input placeholder="Username" className="h-[45px] text-[#bcc1ca]" />
                    </div>

                    <div className="mb-[24px]">
                        <label className="block text-black font-normal text-base mb-2">
                            Password
                        </label>
                        <Input
                            type="password"
                            placeholder="Password"
                            className="h-[45px] text-[#bcc1ca]"
                        />
                    </div>

                    <div className="mb-[24px]">
                        <label className="block text-black font-normal text-base mb-2">
                            Verification Code
                        </label>
                        <Input
                            placeholder="Verification Code"
                            className="h-[45px] text-[#bcc1ca]"
                        />
                    </div>

                    <Button className="w-[120px] h-[52px] bg-[#636ae8] text-white rounded-[10px] text-lg">
                        Submit
                    </Button>
                </div>
            </section>

            {/* Medical History Section */}
            {/* <section className="w-full py-24 bg-white">
                <h2 className="font-['Archivo',Helvetica] text-[32px] text-center text-[#171a1f] leading-[48px] mb-[72px]">
                    Your Medical History
                </h2>

                <div className="flex justify-center gap-5 px-[132px]">
                    {medicalHistoryCards.map((card, index) => (
                        <Card key={index} className="w-[376px] border-none shadow-none">
                            <CardContent className="p-0">
                                <h3 className="font-bold text-[#171a1f] text-base leading-[26px] mb-2">
                                    {card.title}
                                </h3>
                                <p className="text-[#9095a0] text-sm leading-[22px] mb-4">
                                    {card.content}
                                </p>
                                <Button
                                    variant="outline"
                                    className="w-full h-9 border-[#636ae8] text-[#636ae8]"
                                >
                                    Expand
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </section>  */}
            <Patients />

            {/* Data Security Section */}
            <section className="w-full py-24 bg-white">
                <h2 className="font-['Archivo',Helvetica] text-[32px] text-center text-[#171a1f] leading-[48px] mb-[72px]">
                    Your Data Security
                </h2>

                <div className="max-w-[1176px] mx-auto mb-8">
                    <p className="text-black text-base text-center leading-[26px] mb-8">
                        We take the security of your personal data very seriously. The data
                        stored in your EHR is safeguarded through a combination of robust
                        security measures, including encryption, access controls, and the
                        utilization of blockchain technology. Encryption is employed to
                        protect your data both at rest (when stored) and in transit (when it
                        is being transmitted over the internet). This means that even if
                        unauthorized individuals were to gain access to the physical servers
                        where your data is stored, they would be unable to read or make
                        sense of it without the encryption keys.
                    </p>

                    <p className="text-black text-base text-center leading-[26px] mb-8">
                        As a user of our EHR system, you retain a range of rights concerning
                        your personal data. These rights include the right to access your
                        data, the right to rectify any inaccuracies, the right to erase your
                        data under certain circumstances, and the right to restrict or
                        object to its processing. Additionally, you have the right to obtain
                        a copy of your data in a commonly used format. It is important to
                        note that while you have significant control over your personal
                        data, there are certain legal and regulatory obligations that may
                        limit your rights in specific situations. For instance, we may
                        retain certain data for legal compliance or to fulfill your medical
                        records responsibilities.
                    </p>

                    <p className="text-black text-base text-center leading-[26px] mb-8">
                        Your medical records, including the comprehensive and aggregated
                        information you provide to our EHR system, are securely stored on
                        the blockchain. This innovative technology not only enhances the
                        security of your records but also promotes efficient data sharing
                        across authorized healthcare providers. With the blockchain acting
                        as a tamper-proof digital ledger, your medical records remain
                        protected from unauthorized access, manipulation, and potential
                        breaches. Learn more about our security measures and how they
                        protect your data.
                    </p>

                    <div className="flex justify-center mb-4">
                        <InfoIcon className="w-8 h-8" />
                    </div>

                    <div className="flex justify-center">
                        <Button
                            variant="outline"
                            className="text-[#636ae8] border-transparent"
                        >
                            Learn more about our security measures
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    );
};
