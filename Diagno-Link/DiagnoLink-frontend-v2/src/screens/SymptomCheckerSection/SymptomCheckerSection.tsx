import { SendIcon } from "lucide-react";
import { JSX } from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";

export const SymptomCheckerSection = (): JSX.Element => {


    // Diagnosis predictions data
    const diagnosisPredictions = [
        {
            title: "Flu Prediction",
            diagnosis: "Flu",
            confidence: "85%",
        },
        {
            title: "Asthma Risk",
            diagnosis: "Asthma",
            confidence: "78%",
        },
        {
            title: "Diabetes Alert",
            diagnosis: "Diabetes",
            confidence: "92%",
        },
    ];

    // Recommendations data
    const recommendations = [
        "Suggested next steps: Engage in further diagnostic testing or consultation with a specialist to clarify the diagnosis.",
        "Treatment options: Explore effective treatment plans that may include medication regimens or therapeutic interventions to address the diagnosis.",
        "Lifestyle changes: Implement recommended lifestyle modifications such as dietary adjustments, increased physical activity, or stress management techniques to enhance overall well-being.",
    ];

    return (
        <section className="w-full bg-white shadow-md flex flex-col">

            {/* Chat with AI Section */}
            <section className="w-full py-24 px-32">
                <h2 className="text-center text-[32px] font-['Archivo',Helvetica] text-[#171a1f] leading-[48px] mb-16">
                    Chat with AI
                </h2>

                <div className="w-full max-w-[1176px] mx-auto">
                    {/* Chat messages area - empty in the screenshot */}
                    <div className="h-[420px] mb-6">
                        {/* Chat messages would go here */}
                    </div>

                    {/* Message input */}
                    <div className="flex items-center gap-4">
                        <Input
                            className="flex-1 h-11 text-base"
                            placeholder="Type your message"
                        />
                        <Button className="h-11 bg-[#636ae8] text-white">
                            <SendIcon className="w-5 h-5 mr-2" />
                            SendIcon
                        </Button>
                    </div>
                </div>
            </section>

            {/* Diagnosis Predictions Section */}
            <section className="w-full py-24 px-32 border-t">
                <h2 className="text-center text-[32px] font-['Archivo',Helvetica] text-[#171a1f] leading-[48px] mb-16">
                    Your Diagnosis Predictions
                </h2>

                <div className="flex justify-between gap-6">
                    {diagnosisPredictions.map((prediction, index) => (
                        <Card key={index} className="w-[376px] border-none shadow-none">
                            <CardContent className="p-0">
                                <h3 className="font-bold text-base text-[#171a1f] mb-2">
                                    {prediction.title}
                                </h3>
                                <p className="text-sm text-[#9095a0] mb-2">
                                    Diagnosis: {prediction.diagnosis}
                                </p>
                                <p className="text-sm text-[#9095a0] mb-4">
                                    Confidence: {prediction.confidence}
                                </p>
                                <Button
                                    variant="outline"
                                    className="w-full h-9 border-[#636ae8] text-[#636ae8]"
                                >
                                    Learn More
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </section>

            {/* Personalized Recommendations Section */}
            <section className="w-full py-24 px-32 border-t">
                <h2 className="text-center text-[32px] font-['Archivo',Helvetica] text-[#171a1f] leading-[48px] mb-16">
                    Personalized Recommendations
                </h2>

                <div className="max-w-[1176px] mx-auto">
                    <p className="text-base mb-[38px]">
                        Based on the prediction result, we propose the following tailored
                        health recommendations:
                    </p>

                    <ul className="space-y-[38px]">
                        {recommendations.map((recommendation, index) => (
                            <li key={index} className="text-base">
                                - {recommendation}
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
        </section>
    );
};
