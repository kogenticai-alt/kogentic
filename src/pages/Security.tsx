import ScrollToTop from "@/components/common/ScrollToTop";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

const Security = () => {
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
                                Security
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
                                    We are committed to protecting your data and ensuring the highest level of
                                    security across our platform. Our infrastructure, processes, and policies
                                    are designed to safeguard your information from unauthorized access,
                                    misuse, or loss.
                                </p>
                            </section>

                            {/* INFRASTRUCTURE SECURITY */}
                            <section>
                                <h2 className="font-semibold text-foreground mb-2">
                                    Infrastructure & Physical Security
                                </h2>
                                <p>
                                    Our systems are hosted in secure data centers with strict physical
                                    access controls, surveillance, and environmental monitoring to ensure
                                    operational reliability and protection against physical threats.
                                </p>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li>24/7 monitoring and surveillance systems</li>
                                    <li>Restricted access with authentication controls</li>
                                    <li>Climate control and disaster recovery mechanisms</li>
                                </ul>
                            </section>

                            {/* NETWORK SECURITY */}
                            <section>
                                <h2 className="font-semibold text-foreground mb-2">
                                    Network Security
                                </h2>
                                <p>
                                    Our network architecture is designed with segmentation and layered
                                    security to protect sensitive systems and prevent unauthorized access.
                                </p>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li>Secure network segmentation</li>
                                    <li>Firewall and intrusion detection systems</li>
                                    <li>Continuous monitoring of network activity</li>
                                </ul>
                            </section>

                            {/* DATA SECURITY */}
                            <section>
                                <h2 className="font-semibold text-foreground mb-2">
                                    Data Security
                                </h2>
                                <p>
                                    We implement strict data protection mechanisms including encryption,
                                    access control, and data isolation to ensure that customer data remains
                                    secure and confidential.
                                </p>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li>Data encryption in transit and at rest</li>
                                    <li>Role-based access control</li>
                                    <li>Data isolation between customers</li>
                                </ul>
                            </section>

                            {/* APPLICATION SECURITY */}
                            <section>
                                <h2 className="font-semibold text-foreground mb-2">
                                    Application Security
                                </h2>
                                <p>
                                    Our applications are built with security best practices and are
                                    continuously monitored and tested to prevent vulnerabilities.
                                </p>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li>Secure authentication and authorization</li>
                                    <li>Regular security audits and updates</li>
                                    <li>Role-based permissions and activity control</li>
                                </ul>
                            </section>

                            {/* ACCESS CONTROL */}
                            <section>
                                <h2 className="font-semibold text-foreground mb-2">
                                    Access Control & Authentication
                                </h2>
                                <p>
                                    We ensure that only authorized users can access sensitive data through
                                    strong authentication and permission-based access control mechanisms.
                                </p>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li>Role-based user access</li>
                                    <li>Multi-factor authentication (where applicable)</li>
                                    <li>Secure credential management</li>
                                </ul>
                            </section>

                            {/* MONITORING */}
                            <section>
                                <h2 className="font-semibold text-foreground mb-2">
                                    Monitoring & Incident Response
                                </h2>
                                <p>
                                    Our systems are continuously monitored to detect and respond to potential
                                    threats. We follow structured incident response procedures to minimize
                                    risk and ensure quick resolution.
                                </p>
                            </section>

                            {/* COMPLIANCE */}
                            <section>
                                <h2 className="font-semibold text-foreground mb-2">
                                    Compliance & Best Practices
                                </h2>
                                <p>
                                    We follow industry-standard security practices and continuously improve
                                    our systems to align with evolving security standards and regulations.
                                </p>
                            </section>

                            {/* USER RESPONSIBILITY */}
                            <section>
                                <h2 className="font-semibold text-foreground mb-2">
                                    User Responsibilities
                                </h2>
                                <p>
                                    Users are responsible for maintaining the confidentiality of their
                                    credentials and ensuring secure usage of the platform.
                                </p>
                            </section>

                            {/* CONTACT */}
                            <section>
                                <h2 className="font-semibold text-foreground mb-2">
                                    Contact Us
                                </h2>
                                <p>
                                    If you have any questions or concerns regarding security, please contact
                                    us through our official support channels.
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

export default Security;