import { JSX } from "react"
import { Input } from "../../components/ui/input";
import { ChevronDownIcon } from "lucide-react";
import { Button } from "../../components/ui/button";


const Footer = (): JSX.Element => {
    // Footer links
    const footerLinks = [
        {
            title: "Product",
            links: ["Features", "Pricing"],
        },
        {
            title: "Resources",
            links: ["Blog", "User guides", "Webinars"],
        },
        {
            title: "Company",
            links: ["About us", "Contact us"],
        },
        {
            title: "Plans & Pricing",
            links: ["Personal", "Start up", "Organization"],
        },
    ];
    return (
        <footer className="w-full bg-[#fafafb] py-12 shadow-[0px_0px_1px_#171a1f12,0px_0px_2px_#171a1f1f]">
            <div className="max-w-screen-2xl mx-auto px-8">
                {/* Logo */}
                <div className="flex flex-col items-center mb-12">
                    <div className="w-12 h-12 mb-4">
                        <div className="relative w-11 h-11 top-0.5 left-0.5">
                            <div className="relative w-11 h-11">
                                <img
                                    className="absolute w-7 h-3 top-8 left-4"
                                    alt="DiagnoLink Logo Part"
                                    src="https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-22.png"
                                />
                                <div className="absolute w-11 h-11 top-0 left-0">
                                    <img
                                        className="absolute w-3 h-7 top-4 left-0"
                                        alt="DiagnoLink Logo Part"
                                        src="https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-23.png"
                                    />
                                    <img
                                        className="absolute w-3 h-3 top-4 left-4"
                                        alt="DiagnoLink Logo Part"
                                        src="https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-24.png"
                                    />
                                    <img
                                        className="absolute w-11 h-7 top-0 left-0"
                                        alt="DiagnoLink Logo Part"
                                        src="https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-25.png"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                    <h2 className="text-[32px] font-bold text-[#171a1f] font-['Archivo',Helvetica]">
                        DiagnoLink
                    </h2>
                </div>

                {/* Newsletter */}
                <div className="text-center mb-16">
                    <h3 className="text-xl font-bold text-[#025dfc] mb-8 font-['Archivo',Helvetica]">
                        Subscribe to our newsletter
                    </h3>
                    <div className="flex justify-center">
                        <div className="flex">
                            <div className="relative">
                                <Input
                                    className="h-[37px] w-[269px] bg-[#eaecef] border-transparent rounded-[6px_0px_0px_6px] pl-10 text-[#bcc1ca]"
                                    placeholder="Input your email"
                                />
                                <img
                                    className="absolute w-4 h-4 top-2.5 left-3"
                                    alt="Mail icon"
                                    src="https://c.animaapp.com/m8bdnfq4CdVqdB/img/mail.svg"
                                />
                            </div>
                            <Button className="h-9 bg-[#636ae8] rounded-[0px_6px_6px_0px]">
                                Subscribe
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Footer Links */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
                    {footerLinks.map((section, index) => (
                        <div key={index}>
                            <h4 className="text-xl font-bold text-[#005dfd] mb-4 font-['Archivo',Helvetica]">
                                {section.title}
                            </h4>
                            <ul className="space-y-4">
                                {section.links.map((link, i) => (
                                    <li key={i}>
                                        <a
                                            href="#"
                                            className="text-sm text-[#323842] font-['Inter',Helvetica]"
                                        >
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Footer Bottom */}
                <div className="flex flex-col md:flex-row justify-between items-center pt-4 border-t border-gray-200">
                    <div className="flex items-center">
                        <Button
                            variant="outline"
                            className="h-[37px] bg-[#eaecef] border-transparent rounded-md text-[#171a1f] text-sm"
                        >
                            English
                            <ChevronDownIcon className="ml-2 h-4 w-4" />
                        </Button>
                    </div>

                    <div className="flex items-center space-x-2 text-sm text-[#424955] font-['Inter',Helvetica]">
                        <span>© 2024 Brand, Inc.</span>
                        <span className="text-[11px]">•</span>
                        <a href="#">Privacy</a>
                        <span className="text-[11px]">•</span>
                        <a href="#">Terms</a>
                        <span className="text-[11px]">•</span>
                        <a href="#">Sitemap</a>
                    </div>

                    <div className="flex space-x-4">
                        {[1, 2, 3, 4].map((i) => (
                            <a
                                key={i}
                                href="#"
                                className="w-6 h-6 flex items-center justify-center"
                            >
                                <div
                                    className={`relative w-[19px] h-${i === 3 ? "[19px]" : i === 4 ? "[18px]" : i === 2 ? "4" : "3.5"} ${i === 4
                                        ? "top-[3px] left-[3px]"
                                        : i === 3
                                            ? "top-0.5 left-0.5"
                                            : i === 2
                                                ? "top-1 left-0.5"
                                                : "top-[5px] left-0.5"
                                        } bg-[url(https://c.animaapp.com/m8bdnfq4CdVqdB/img/group-${17 + i}.png)] bg-[100%_100%]`}
                                />
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
