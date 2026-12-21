
import {
    UserRoundCheck,
    CreditCard,
    Flag,
    ShieldCheck,
    ChevronRight,
    Check
} from "lucide-react";

const SafetyTrust = () => {
    return (
        <div className="help">
            <section className="page-hero hero-padding-0">
                <div className="container hero-container">
                    <div className="hero-content">
                        <h1>Safety & <span className="ui-accent">Trust</span></h1>
                        <p>A safe, fair, and reliable place to find work, hire talent, and grow your business.</p>
                    </div>
                    <img src="/assets/images/safety-banner.webp" alt="safety-banner" />
                </div>
            </section>

            <div className="page-body">
                <div className="container">
                    <div className="grid-2">

                        <a className="safety-topic" href="#">
                            <span className="safety-topic__icon">
                                <UserRoundCheck size={32} strokeWidth={2} />
                            </span>
                            <div className="safety-topic__main">
                                <b>Verified Users</b>
                                <p>Build trust with verified profiles, email, phone and ID checks.</p>
                            </div>
                            {/* <ChevronRight size={16} strokeWidth={2} /> */}
                        </a>

                        <a className="safety-topic" href="#">
                            <span className="safety-topic__icon">
                                <CreditCard size={32} strokeWidth={2} />
                            </span>
                            <div className="safety-topic__main">
                                <b>Secure Payments</b>
                                <p>Safe and protected payments with escrow, so you get paid for your work.</p>
                            </div>
                            {/* <ChevronRight size={16} strokeWidth={2} /> */}
                        </a>

                        <a className="safety-topic" href="#">
                            <span className="safety-topic__icon">
                                <Flag size={32} strokeWidth={2} />
                            </span>
                            <div className="safety-topic__main">
                                <b>Report & Resolve</b>
                                <p>Easily report suspicious jobs, profiles or behaviour. Our team reviews and acts quickly.</p>
                            </div>
                            {/* <ChevronRight size={16} strokeWidth={2} /> */}
                        </a>

                        <a className="safety-topic" href="#">
                            <span className="safety-topic__icon">
                                <ShieldCheck size={32} strokeWidth={2} />
                            </span>
                            <div className="safety-topic__main">
                                <b>User Safety</b>
                                <p>Clear community rules, privacy protection and tools to keep your experience safe and professional.</p>
                            </div>
                            {/* <ChevronRight size={16} strokeWidth={2} /> */}
                        </a>

                    </div>

                    <div className="commitment-banner">
                        <ShieldCheck size={50} strokeWidth={2} />
                        <div>
                            <h2>Our Commitment</h2>
                            <p>We actively monitor the platform, prevent abuse and keep your data secure.</p>
                        </div>
                    </div>

                    <div className="safety-tips">
                        <h2>Safety Tips</h2>
                        <div className="grid-3 safety-tip__grid">

                            <div className="safety-tip__box">
                                <Check size={20} strokeWidth={2} />
                                <p>Keep communication on Geeggle.</p>
                            </div>

                            <div className="safety-tip__box">
                                <Check size={20} strokeWidth={2} />
                                <p>Be cautious of unrealistic offers.</p>
                            </div>

                            <div className="safety-tip__box">
                                <Check size={20} strokeWidth={2} />
                                <p>Report any suspicious activity.</p>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default SafetyTrust;
