import RecentlyViewed from "@ /components/recentlyviewed/recentlyviewed";
import React from "react";

function Quality() {
    return (
        <>
            <section className="pt-56 pb-2 md:pt-30 xl:pt-30 px-8">
                <div className="max-w-5xl mx-auto text-center mt-4 mb-12">
                    <h2 className="text-3xl md:text-4xl font-semibold text-gray-800 mb-4">
                        Our Quality Policy
                    </h2>
                    <p className="text-gray-600 text-lg leading-relaxed">
                        Quality is not just a commitment — it is our mission. Our policy
                        defines the standards, systems, and processes that guide us toward
                        delivering excellence in every project we undertake.
                    </p>
                </div>
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 lg:gap-12">
                    <div className="bg-white p-8 rounded-xl shadow-md">
                        <h3 className="text-xl font-semibold text-gray-800 mb-6">
                            Core Quality Objectives
                        </h3>
                        <ul className="space-y-4 text-gray-700">
                            <li>• Utmost Satisfaction of Client's Expectations</li>
                            <li>• Innovative, Cost and Time Effective Services</li>
                            <li>• Consistent and Continuous Quality Improvement</li>
                            <li>• Fulfillment of Defined Quality Objective Targets</li>
                            <li>• Development as an International Centre of Excellence</li>
                            <li>• Continuous Market Evaluation to Explore Challenging Areas</li>
                        </ul>
                        <p className="mt-6 text-gray-600 leading-relaxed">
                            Our structured policy ensures that every project aligns with our
                            defined standards and strategic direction, enabling sustainable
                            growth and operational excellence.
                        </p>
                    </div>
                    <div className="bg-white p-8 rounded-xl shadow-md">
                        <h3 className="text-xl font-semibold text-gray-800 mb-6">
                            Our Implementation Process
                        </h3>
                        <ul className="space-y-4 text-gray-700">
                            <li>• Task Definition</li>
                            <li>• Task Assignment</li>
                            <li>• QC / QA Plan for Each Task Element</li>
                            <li>• Documentation and Feedback</li>
                        </ul>
                        <p className="mt-6 text-gray-600 leading-relaxed">
                            Our quality application begins from bid preparation itself. Even
                            when bids are not won, the effort strengthens our process. For
                            every awarded project, we carefully complete the foundational
                            steps, set measurable targets, and ensure they are achieved with
                            precision.
                        </p>
                        <p className="mt-4 text-gray-600 leading-relaxed">
                            Our control systems are designed to eliminate human errors and
                            maintain consistent performance. This structured approach has been
                            instrumental in building long-term trust and delivering reliable
                            outcomes.
                        </p>
                    </div>
                </div>
                <div className="max-w-4xl mx-auto text-center mt-16">
                    <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                        Commitment to Excellence
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                        We believe that quality is a continuous journey, not a destination.
                        By integrating advanced methodologies, regular performance reviews,
                        and client feedback mechanisms, we ensure our services remain
                        innovative, efficient, and globally competitive.
                    </p>
                </div>
                <div className="mt-16 text-center">
                    <h3 className="text-2xl font-semibold text-gray-800 mb-8">
                        Our Certifications
                    </h3>
                    <div className="flex flex-wrap justify-center items-center gap-8">
                        <img src="/images/cert1.jpg" alt="Certificate 1" className="xl:w-100 h-auto object-contain transition duration-300"/>
                    </div>
                </div>
            </section>
            <RecentlyViewed />
        </>
    )
}

export default Quality;