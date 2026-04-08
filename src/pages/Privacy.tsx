import ScrollToTop from "@/components/common/ScrollToTop";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

const Privacy = () => {
    return (
        <>
            <ScrollToTop />
            <Navbar />
            <main className="bg-background text-foreground py-20">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto space-y-10">

                        {/* HEADER */}
                        <div className="pt-20 lg:pt-24">
                            <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4">
                                Privacy Policy
                            </h1>
                            {/* <p className="text-muted-foreground text-sm">
                                Last updated: {new Date().toLocaleDateString()}
                            </p> */}
                        </div>

                        {/* CONTENT */}
                        <div className="space-y-8 text-[15px] leading-relaxed text-muted-foreground">

                            {/* INTRO */}
                            <section>
                                <p>
                                    This Privacy Policy explains how we collect, use, disclose, and safeguard your
                                    information when you use our platform and services. By using our services,
                                    you agree to the collection and use of information in accordance with this policy.
                                </p>
                            </section>

                            {/* INFO WE COLLECT */}
                            <section>
                                <h2 className="font-semibold text-foreground mb-2">
                                    Information We Collect
                                </h2>
                                <p>
                                    We may collect personal information such as your name, email address,
                                    phone number, company details, and other relevant data when you register,
                                    interact with our platform, or communicate with us.
                                </p>
                                <p>
                                    We may also collect non-personal data such as browser type, device information,
                                    IP address, and usage patterns to improve our services.
                                </p>
                            </section>

                            {/* HOW WE USE */}
                            <section>
                                <h2 className="font-semibold text-foreground mb-2">
                                    How We Use Your Information
                                </h2>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li>To provide, operate, and maintain our services</li>
                                    <li>To improve user experience and platform performance</li>
                                    <li>To communicate updates, offers, and support information</li>
                                    <li>To ensure security and prevent fraudulent activities</li>
                                </ul>
                            </section>

                            {/* DATA SHARING */}
                            <section>
                                <h2 className="font-semibold text-foreground mb-2">
                                    Sharing of Information
                                </h2>
                                <p>
                                    We do not sell your personal data. We may share information with trusted
                                    third-party service providers who assist in operating our platform,
                                    subject to strict confidentiality obligations.
                                </p>
                            </section>

                            {/* COOKIES */}
                            <section>
                                <h2 className="font-semibold text-foreground mb-2">
                                    Cookies and Tracking Technologies
                                </h2>
                                <p>
                                    We use cookies and similar tracking technologies to enhance user experience,
                                    analyze usage, and improve our services. You can control cookie preferences
                                    through your browser settings.
                                </p>
                            </section>

                            {/* DATA SECURITY */}
                            <section>
                                <h2 className="font-semibold text-foreground mb-2">
                                    Data Security
                                </h2>
                                <p>
                                    We implement appropriate technical and organizational measures to protect
                                    your data against unauthorized access, alteration, disclosure, or destruction.
                                </p>
                            </section>

                            {/* DATA RETENTION */}
                            <section>
                                <h2 className="font-semibold text-foreground mb-2">
                                    Data Retention
                                </h2>
                                <p>
                                    We retain your personal information only for as long as necessary to fulfill
                                    the purposes outlined in this policy, unless a longer retention period is required by law.
                                </p>
                            </section>

                            {/* USER RIGHTS */}
                            <section>
                                <h2 className="font-semibold text-foreground mb-2">
                                    Your Rights
                                </h2>
                                <p>
                                    You have the right to access, update, or request deletion of your personal
                                    information. You may also object to or restrict certain processing activities.
                                </p>
                            </section>

                            {/* THIRD PARTY */}
                            <section>
                                <h2 className="font-semibold text-foreground mb-2">
                                    Third-Party Services
                                </h2>
                                <p>
                                    Our platform may contain links to third-party services. We are not responsible
                                    for the privacy practices of those external platforms.
                                </p>
                            </section>

                            {/* CHILDREN */}
                            <section>
                                <h2 className="font-semibold text-foreground mb-2">
                                    Children's Privacy
                                </h2>
                                <p>
                                    Our services are not intended for individuals under the age of 13.
                                    We do not knowingly collect personal data from children.
                                </p>
                            </section>

                            {/* POLICY CHANGES */}
                            <section>
                                <h2 className="font-semibold text-foreground mb-2">
                                    Changes to This Policy
                                </h2>
                                <p>
                                    We may update this Privacy Policy from time to time. Changes will be posted
                                    on this page with an updated revision date.
                                </p>
                            </section>

                            {/* CONTACT */}
                            <section>
                                <h2 className="font-semibold text-foreground mb-2">
                                    Contact Us
                                </h2>
                                <p>
                                    If you have any questions regarding this Privacy Policy, please contact us
                                    through our official support channels.
                                </p>
                            </section>

                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>

    );
};

export default Privacy;