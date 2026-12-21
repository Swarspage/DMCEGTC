import { Cpu, Radio } from "lucide-react";
import { Reveal } from "./Reveal";

const computerTopics = [
    "AI & ML", "Deep Learning", "Data Science", "Big Data Analytics",
    "Cloud Computing", "IoT", "Cyber Security", "Blockchain",
    "Computer Networks", "Software Engineering", "Web & Mobile Technologies",
    "Computer Vision", "NLP", "HCI", "Green Computing", "Smart Systems"
];

const electronicsTopics = [
    "Communication Systems", "Signal Processing", "VLSI & Embedded Systems",
    "Robotics & Automation", "Sensors & Instrumentation", "Control Systems",
    "Power Electronics", "Smart & Intelligent Devices"
];

export const ConferenceTracks = () => {
    return (
        <section id="tracks" className="py-16 sm:py-20 bg-white relative overflow-hidden">
            <div className="container relative z-10">
                <Reveal className="text-center mb-16 px-4">
                    <h2 className="font-heading text-xl sm:text-2xl md:text-3xl font-extrabold text-navy mb-4">
                        Conference Track
                    </h2>
                    <div className="h-1 w-20 bg-primary mx-auto rounded-full" />
                    <p className="mt-6 text-slate-600 max-w-2xl mx-auto text-sm sm:text-base font-medium leading-relaxed">
                        Exploring the frontiers of technology through a unified interdisciplinary track bridging computing and electronics innovation.
                    </p>
                </Reveal>

                <div className="max-w-5xl mx-auto px-4">
                    <Reveal className="group relative" delay={100}>
                        <div className="bg-slate-50 border border-slate-200 p-6 sm:p-10 rounded-3xl transition-all duration-300 hover:shadow-xl hover:border-primary/20">
                            <div className="flex flex-col sm:flex-row sm:items-center gap-5 mb-8 pb-6 border-b border-slate-200/80">
                                <div className="flex items-center gap-2 shrink-0">
                                    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-primary/10 rounded-2xl flex items-center justify-center">
                                        <Cpu className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
                                    </div>
                                    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-secondary/10 rounded-2xl flex items-center justify-center">
                                        <Radio className="h-6 w-6 sm:h-7 sm:w-7 text-secondary" />
                                    </div>
                                </div>
                                <div>
                                    <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest rounded-full mb-1">
                                        Main Track
                                    </span>
                                    <h3 className="font-heading text-base sm:text-lg md:text-xl font-bold text-navy">
                                        Emerging Trends in Computing & Electronics Convergence
                                    </h3>
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    <h4 className="text-sm sm:text-base font-bold text-navy/80 flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                                        Computing & Intelligent Systems
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {computerTopics.map((tag) => (
                                            <span key={tag} className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-600 hover:border-primary/30 hover:text-primary transition-all cursor-default">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <h4 className="text-sm sm:text-base font-bold text-navy/80 flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                                        Electronics & Hardware Systems
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {electronicsTopics.map((tag) => (
                                            <span key={tag} className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-600 hover:border-secondary/30 hover:text-secondary transition-all cursor-default">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
};
