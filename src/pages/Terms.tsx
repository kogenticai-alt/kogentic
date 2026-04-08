import ScrollToTop from "@/components/common/ScrollToTop";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

const Terms = () => {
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
                                Terms & Conditions
                            </h1>
                            {/* <p className="text-muted-foreground text-sm">
                                Last updated: {new Date().toLocaleDateString()}
                            </p> */}
                        </div>

                        {/* CONTENT */}
                        <div className="space-y-8 text-[15px] leading-relaxed text-muted-foreground">

                            <section>
                                <p>
                                    These Terms & Conditions govern your use of our platform and services.
                                    By accessing or using our services, you agree to be bound by these terms.
                                </p>
                            </section>

                            <section>
                                <h2 className="font-semibold text-foreground mb-2">
                                    Acceptance of Terms
                                </h2>
                                <p>
                                    By using our platform, you confirm that you have the authority to
                                    enter into this agreement, either personally or on behalf of an organization.
                                </p>
                            </section>

                            <section>
                                <h2 className="font-semibold text-foreground mb-2">
                                    Use of Services
                                </h2>
                                <p>
                                    You agree to use our services only for lawful purposes and must not
                                    misuse the platform or attempt unauthorized access.
                                </p>
                            </section>

                            <section>
                                <h2 className="font-semibold text-foreground mb-2">
                                    Account Responsibility
                                </h2>
                                <p>
                                    You are responsible for maintaining the confidentiality of your account
                                    and all activities under it.
                                </p>
                            </section>

                            <section>
                                <h2 className="font-semibold text-foreground mb-2">
                                    Subscription & Billing
                                </h2>
                                <p>
                                    Some features may require a paid subscription. Pricing and billing terms
                                    will be communicated clearly before purchase.
                                </p>
                            </section>

                            <section>
                                <h2 className="font-semibold text-foreground mb-2">
                                    Restrictions
                                </h2>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li>No illegal usage</li>
                                    <li>No reverse engineering</li>
                                    <li>No unauthorized access attempts</li>
                                </ul>
                            </section>

                            <section>
                                <h2 className="font-semibold text-foreground mb-2">
                                    Termination
                                </h2>
                                <p>
                                    We may suspend or terminate your account if you violate these terms.
                                </p>
                            </section>

                            <section>
                                <h2 className="font-semibold text-foreground mb-2">
                                    Limitation of Liability
                                </h2>
                                <p>
                                    We are not liable for indirect or incidental damages arising from the use
                                    of our services.
                                </p>
                            </section>

                            <section>
                                <h2 className="font-semibold text-foreground mb-2">
                                    Changes to Terms
                                </h2>
                                <p>
                                    We may update these terms at any time. Continued use means acceptance of updates.
                                </p>
                            </section>

                            <section>
                                <h2 className="font-semibold text-foreground mb-2">
                                    Contact Us
                                </h2>
                                <p>
                                    For any questions regarding these terms, please contact us through our official support channels.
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

export default Terms;