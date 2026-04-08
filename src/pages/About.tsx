import aboutBanner from "@/assets/about/about-banner.png";
import p1 from "@/assets/about/p1.png";
import p2 from "@/assets/about/p2.png";
import p3 from "@/assets/about/p3.png";
import p4 from "@/assets/about/p4.png";
import pBanner from "@/assets/about/problem-banner.png";
import check from "@/assets/about/check.png";
import solutionBnner from "@/assets/about/solution-banner.png";
import A1 from "@/assets/about/A1.png";
import A2 from "@/assets/about/A2.png";
import A3 from "@/assets/about/A3.png";
import A4 from "@/assets/about/A4.png";
import agenticBanner from "@/assets/about/Agentic-banner.png";
import moreQualified from "@/assets/about/more-qualified.png";
import fasterPipeline from "@/assets/about/faster-pipeline-growth.png";
import lessManualWork from "@/assets/about/less-manual-work.png";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/common/ScrollToTop";

const About = () => {

    return (
        <>
            <ScrollToTop />
            <div className="min-h-screen bg-background">
                <Navbar />
                <main className="bg-background text-foreground font-body">

                    {/* HERO / ABOUT SECTION */}
                    <section className="relative min-h-screen flex items-center justify-center pt-20 lg:pt-24 pb-12 overflow-hidden">

                        {/* Background Pattern */}
                        <div className="absolute bg-no-repeat inset-0 bg-[url('/src/assets/about/abt-bck.png')] bg-cover bg-center pointer-events-none" />

                        <div className="container mx-auto px-4 relative z-10">
                            <div className="max-w-4xl mx-auto text-center">

                                {/* LABEL */}
                                <p className="text-[11px] tracking-widest font-semibold text-accent uppercase mb-4">
                                    About Kogentic
                                </p>

                                {/* HEADING */}
                                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
                                    The AI engine powering <br />
                                    <span className="text-accent">
                                        modern outbound sales.
                                    </span>
                                </h1>

                                {/* DESCRIPTION */}
                                <p className="text-[15px] text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-3">
                                    At Kogentic, we believe sales teams should spend their time closing
                                    conversations, not managing busywork.
                                </p>

                                <p className="text-[15px] text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-4">
                                    Modern sales is filled with repetitive tasks finding leads, writing outreach
                                    messages, tracking responses, and remembering follow-ups.
                                </p>

                                <p className="text-[15px] font-semibold text-foreground mb-8">
                                    Kogentic is built to change that.
                                </p>

                                {/* CTA */}
                                <button className="bg-accent text-white px-6 py-3 rounded-md font-medium shadow-md hover:opacity-90 transition">
                                    Start Free Trial →
                                </button>

                            </div>
                        </div>
                    </section>

                    {/* PROBLEM SECTION */}
                    <section className="py-20 relative bg-card">
                        {/* Background */}
                        <div className="absolute inset-0" />

                        <div className="container mx-auto px-4 relative z-10">
                            <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

                                {/* LEFT */}
                                <div>
                                    <p className="text-[11px] tracking-widest font-semibold text-accent uppercase mb-3">
                                        The Problem
                                    </p>

                                    <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4 leading-tight">
                                        Why Outbound Sales <br /> Is Broken
                                    </h2>

                                    <p className="text-[15px] text-muted-foreground leading-relaxed mb-8 max-w-xl">
                                        Today's outbound sales process is fragmented and manual. Teams rely on multiple tools to manage leads,
                                        outreach, engagement tracking, and scheduling. Instead of focusing on real conversations, sales teams spend
                                        hours managing operational tasks.
                                    </p>

                                    {/* LIST WITH DIFFERENT ICONS */}
                                    <ul className="space-y-4">
                                        {[
                                            {
                                                text: "Time spent finding and verifying leads",
                                                icon: p1,
                                            },
                                            {
                                                text: "Writing repetitive outreach messages",
                                                icon: p2,
                                            },
                                            {
                                                text: "Tracking replies across fragmented tools",
                                                icon: p3,
                                            },
                                            {
                                                text: "Managing follow-ups manually",
                                                icon: p4,
                                            },
                                        ].map((item, i) => (
                                            <li key={i} className="flex items-start gap-3 items-center">

                                                {/* ICON */}
                                                <img
                                                    src={item.icon}
                                                    alt="icon"
                                                    className="w-8 h-8 mt-0.5 object-contain"
                                                />

                                                {/* TEXT */}
                                                <span className="text-[14px] font-medium text-foreground">
                                                    {item.text}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* RIGHT (IMAGE PLACEHOLDER) */}
                                <div className="flex justify-end">
                                    <img src={pBanner} alt=" Why Outbound Sales Is Broken" />
                                </div>

                            </div>
                        </div>
                    </section>

                    {/* SOLUTION SECTION */}
                    <section className="py-20 relative bg-background">
                        <div className="container mx-auto px-4">
                            <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

                                {/* LEFT */}
                                <div>
                                    {/* Label */}
                                    <p className="text-[11px] tracking-widest font-semibold text-accent uppercase mb-3">
                                        Our Solution
                                    </p>

                                    {/* Heading */}
                                    <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4 leading-tight">
                                        The Kogentic Autonomous <br /> AI Platform
                                    </h2>

                                    {/* Highlight line */}
                                    <p className="text-accent font-medium text-[14px] mb-3">
                                        Let AI run your outbound sales engine 24/7.
                                    </p>

                                    {/* Description */}
                                    <p className="text-[15px] text-muted-foreground leading-relaxed mb-8 max-w-xl">
                                        Kogentic is an autonomous AI sales platform designed to manage the entire outbound workflow. From discovering high-intent prospects to sending personalized outreach and booking qualified meetings, Kogentic's AI agents work quietly in the background while your team focuses on building relationships and closing deals.
                                    </p>

                                    {/* FEATURES */}
                                    <div className="grid grid-cols-2 gap-y-4 gap-x-6 mb-6">

                                        {[
                                            { text: "Lead discovery" },
                                            { text: "Engagement tracking" },
                                            { text: "Data enrichment" },
                                            { text: "Calendar automation" },
                                            { text: "AI-driven outreach" },
                                        ].map((item, i) => (
                                            <div key={i} className="flex items-center gap-3">

                                                <img
                                                    src={check}
                                                    alt=""
                                                    className="w-4 h-4 object-contain"
                                                />

                                                <span className="text-[14px] text-foreground">
                                                    {item.text}
                                                </span>
                                            </div>
                                        ))}

                                    </div>

                                    {/* Bottom line */}
                                    <p className="text-[14px] text-foreground font-medium">
                                        One intelligent system. No fragmented tools. No manual workflows.
                                    </p>
                                </div>

                                {/* RIGHT (IMAGE PLACEHOLDER) */}
                                <div className="flex justify-end">
                                    <img src={solutionBnner} alt="The Kogentic Autonomous AI Platform" />
                                </div>

                            </div>
                        </div>
                    </section>

                    {/* AGENTIC AI SECTION */}
                    <section className="py-20 relative bg-card">
                        <div className="container mx-auto px-4">
                            <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

                                {/* LEFT (IMAGE PLACEHOLDER) */}
                                <div className="flex justify-start">
                                    <img src={agenticBanner} alt="Meet the Agentic AI Assistant" />
                                </div>

                                {/* RIGHT */}
                                <div>
                                    <p className="text-[11px] tracking-widest font-semibold text-accent uppercase mb-3">
                                        Agentic AI
                                    </p>

                                    <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4 leading-tight">
                                        Meet the Agentic <br /> AI Assistant
                                    </h2>

                                    <p className="text-accent font-medium text-[14px] mb-3">
                                        Your AI-powered co-pilot for sales success.
                                    </p>

                                    <p className="text-[15px] text-muted-foreground leading-relaxed mb-8 max-w-xl">
                                        At the heart of Kogentic is an Agentic AI assistant that doesn’t just answer questions —
                                        it executes actions across your sales pipeline.
                                    </p>

                                    {/* FEATURES WITH DIFFERENT ICONS */}
                                    <ul className="space-y-4 mb-6">
                                        {[
                                            {
                                                text: "Find qualified prospects",
                                                icon: A1,
                                            },
                                            {
                                                text: "Start personalized outreach campaigns",
                                                icon: A2,
                                            },
                                            {
                                                text: "Follow up with engaged leads",
                                                icon: A3,
                                            },
                                            {
                                                text: "Book meetings automatically",
                                                icon: A4,
                                            },
                                        ].map((item, i) => (
                                            <li key={i} className="flex items-start gap-3">

                                                {/* ICON BOX */}
                                                <div className="w-7 h-7 flex items-center justify-center">
                                                    <img
                                                        src={item.icon}
                                                        alt="icon"
                                                        className="w-8 h-8 object-contain"
                                                    />
                                                </div>

                                                <span className="text-[14px] text-foreground font-medium">
                                                    {item.text}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>

                                    <p className="text-accent text-[14px] font-medium">
                                        Your AI assistant turns instructions into real pipeline activity instantly.
                                    </p>
                                </div>

                            </div>
                        </div>
                    </section>

                    {/* FUTURE OF SALES SECTION */}
                    <section className="py-24 relative overflow-hidden bg-[radial-gradient(circle_at_center,_hsl(209_64%_16%)_0%,_hsl(210_62%_11%)_100%)]">

                        <div className="container mx-auto px-4">
                            <div className="max-w-6xl mx-auto text-center">

                                {/* LABEL */}
                                <p className="text-[11px] tracking-widest font-semibold text-accent uppercase mb-4">
                                    The Future of Sales
                                </p>

                                {/* HEADING */}
                                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                                    AI-Powered Sales, Human Success.
                                </h2>

                                {/* SUBTEXT */}
                                <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-16">
                                    The modern outbound engine is AI-fueled and human-driven.
                                </p>

                                {/* CARDS */}
                                <div className="grid md:grid-cols-3 gap-6 mb-12">

                                    {[
                                        {
                                            title: "More qualified conversations",
                                            desc: "AI ensures every outreach is targeted and relevant.",
                                            icon: moreQualified,
                                        },
                                        {
                                            title: "Faster pipeline growth",
                                            desc: "Automated workflows accelerate your sales cycle.",
                                            icon: fasterPipeline,
                                        },
                                        {
                                            title: "Less manual work for your team",
                                            desc: "Free your team to focus on closing, not admin.",
                                            icon: lessManualWork,
                                        },
                                    ].map((item, i) => (
                                        <div
                                            key={i}
                                            className="group relative p-6 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md transition-all duration-300 hover:border-accent hover:shadow-[0_0_40px_hsl(26_100%_55%/0.35)] hover:scale-[1.02]"
                                        >
                                            {/* ICON */}
                                            <div className="w-10 h-10 mx-auto mb-4 flex items-center justify-center rounded-md bg-accent/10 transition group-hover:bg-accent/20">
                                                <img
                                                    src={item.icon}
                                                    alt="icon"
                                                    className="w-8 h-8 object-contain"
                                                />
                                            </div>

                                            {/* TITLE */}
                                            <h3 className="text-white font-semibold mb-2 text-center">
                                                {item.title}
                                            </h3>

                                            {/* DESC */}
                                            <p className="text-sm text-muted-foreground text-center">
                                                {item.desc}
                                            </p>
                                        </div>
                                    ))}

                                </div>

                                {/* CTA */}
                                <div className="flex flex-col sm:flex-row gap-4 justify-center">

                                    {/* PRIMARY BUTTON */}
                                    <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-accent text-accent-foreground btn-glow hover:scale-105 hover:shadow-lg h-14 rounded-xl px-8 text-base group">
                                        Start Free Trial →
                                    </button>

                                    {/* SECONDARY BUTTON */}
                                    <button className="border border-white/20 text-white px-6 py-3 rounded-md font-medium hover:bg-white/10 transition">
                                        Book Demo
                                    </button>

                                </div>

                            </div>
                        </div>
                    </section>

                </main>
                <Footer />
            </div></>

    );
}

export default About;