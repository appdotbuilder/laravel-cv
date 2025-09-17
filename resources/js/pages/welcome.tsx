import React from 'react';
import { AppShell } from '@/components/app-shell';
import { Icon } from '@/components/icon';
import { User, Mail, Phone, Github, Linkedin, Twitter, Image } from 'lucide-react';

interface Project {
    name: string;
    image: string;
    description: string;
    languages: string[];
}

export default function Welcome() {
    const workExperience = [
        {
            company: "Tech Innovation Corp",
            role: "Senior Software Engineer",
            duration: "2022 - Present",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
        },
        {
            company: "Digital Solutions Ltd",
            role: "Full Stack Developer",
            duration: "2020 - 2022",
            description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
        },
        {
            company: "StartupTech",
            role: "Software Developer",
            duration: "2018 - 2020",
            description: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."
        }
    ];

    const education = [
        {
            institution: "Universitas Teknologi Indonesia",
            degree: "S1 Teknik Informatika",
            duration: "2014 - 2018",
            description: "Magna cum laude dengan fokus pada Software Engineering dan Database Systems."
        },
        {
            institution: "SMA Negeri 1 Jakarta",
            degree: "Ilmu Pengetahuan Alam",
            duration: "2011 - 2014",
            description: "Juara 1 Olimpiade Matematika tingkat provinsi."
        }
    ];

    const skills = [
        "PHP", "Laravel", "JavaScript", "TypeScript", "React", "Vue.js",
        "Node.js", "Python", "MySQL", "PostgreSQL", "MongoDB", "Redis",
        "Docker", "AWS", "Git", "RESTful APIs", "GraphQL", "TDD"
    ];

    const projects: Project[] = [
        {
            name: "E-Commerce Platform",
            image: "/images/project1.jpg",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Platform e-commerce modern dengan fitur lengkap untuk bisnis online.",
            languages: ["Laravel", "React", "MySQL", "Redis"]
        },
        {
            name: "Task Management System",
            image: "/images/project2.jpg",
            description: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Sistem manajemen tugas untuk tim development.",
            languages: ["Vue.js", "Node.js", "MongoDB", "Socket.io"]
        },
        {
            name: "Real-time Analytics Dashboard",
            image: "/images/project3.jpg",
            description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco. Dashboard analytics real-time untuk monitoring bisnis.",
            languages: ["React", "Python", "PostgreSQL", "WebSockets"]
        }
    ];

    return (
        <AppShell>
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-green-50">
                {/* Hero Section */}
                <section className="relative bg-gradient-to-r from-green-600 via-green-500 to-green-400 text-white py-20 overflow-hidden">
                    <div className="absolute inset-0 bg-black/10"></div>
                    <div className="container mx-auto px-6 relative z-10">
                        <div className="max-w-4xl mx-auto text-center">
                            <div className="mb-8">
                                <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center">
                                    <Icon iconNode={User} className="w-16 h-16 text-white" />
                                </div>
                                <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-white to-green-100 bg-clip-text text-transparent">
                                    John Developer
                                </h1>
                                <p className="text-xl md:text-2xl text-green-100 font-medium">
                                    Senior Software Engineer
                                </p>
                            </div>
                            <p className="text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
                                Passionate software engineer dengan 6+ tahun pengalaman dalam mengembangkan 
                                aplikasi web modern dan solusi teknologi inovatif.
                            </p>
                        </div>
                    </div>
                </section>

                {/* About Me Section */}
                <section className="py-20">
                    <div className="container mx-auto px-6">
                        <div className="max-w-4xl mx-auto">
                            <h2 className="text-4xl font-bold text-slate-800 mb-8 text-center">
                                <span className="bg-gradient-to-r from-green-600 to-green-500 bg-clip-text text-transparent">
                                    Tentang Saya
                                </span>
                            </h2>
                            <div className="bg-white rounded-2xl shadow-xl shadow-green-100/50 p-8 md:p-12 border border-green-100 hover:shadow-2xl hover:shadow-green-200/50 transition-all duration-300">
                                <p className="text-lg text-slate-600 leading-relaxed mb-6">
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor 
                                    incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud 
                                    exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                                </p>
                                <p className="text-lg text-slate-600 leading-relaxed">
                                    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu 
                                    fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in 
                                    culpa qui officia deserunt mollit anim id est laborum.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Work Experience Section */}
                <section className="py-20 bg-slate-50">
                    <div className="container mx-auto px-6">
                        <div className="max-w-5xl mx-auto">
                            <h2 className="text-4xl font-bold text-slate-800 mb-12 text-center">
                                <span className="bg-gradient-to-r from-green-600 to-green-500 bg-clip-text text-transparent">
                                    Pengalaman Kerja
                                </span>
                            </h2>
                            <div className="space-y-8">
                                {workExperience.map((exp, index) => (
                                    <div key={index} className="group bg-white rounded-2xl shadow-lg shadow-green-100/30 p-8 border border-green-100 hover:shadow-xl hover:shadow-green-200/40 hover:-translate-y-1 transition-all duration-300">
                                        <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                                            <div>
                                                <h3 className="text-2xl font-bold text-slate-800 mb-2 group-hover:text-green-600 transition-colors">
                                                    {exp.role}
                                                </h3>
                                                <p className="text-lg font-semibold text-green-600 mb-2">
                                                    {exp.company}
                                                </p>
                                            </div>
                                            <span className="text-slate-500 font-medium bg-green-50 px-4 py-2 rounded-full border border-green-200">
                                                {exp.duration}
                                            </span>
                                        </div>
                                        <p className="text-slate-600 leading-relaxed">
                                            {exp.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Education Section */}
                <section className="py-20">
                    <div className="container mx-auto px-6">
                        <div className="max-w-5xl mx-auto">
                            <h2 className="text-4xl font-bold text-slate-800 mb-12 text-center">
                                <span className="bg-gradient-to-r from-green-600 to-green-500 bg-clip-text text-transparent">
                                    Pendidikan
                                </span>
                            </h2>
                            <div className="space-y-8">
                                {education.map((edu, index) => (
                                    <div key={index} className="group bg-white rounded-2xl shadow-lg shadow-green-100/30 p-8 border border-green-100 hover:shadow-xl hover:shadow-green-200/40 hover:-translate-y-1 transition-all duration-300">
                                        <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                                            <div>
                                                <h3 className="text-2xl font-bold text-slate-800 mb-2 group-hover:text-green-600 transition-colors">
                                                    {edu.degree}
                                                </h3>
                                                <p className="text-lg font-semibold text-green-600 mb-2">
                                                    {edu.institution}
                                                </p>
                                            </div>
                                            <span className="text-slate-500 font-medium bg-green-50 px-4 py-2 rounded-full border border-green-200">
                                                {edu.duration}
                                            </span>
                                        </div>
                                        <p className="text-slate-600 leading-relaxed">
                                            {edu.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Skills Section */}
                <section className="py-20 bg-slate-50">
                    <div className="container mx-auto px-6">
                        <div className="max-w-5xl mx-auto">
                            <h2 className="text-4xl font-bold text-slate-800 mb-12 text-center">
                                <span className="bg-gradient-to-r from-green-600 to-green-500 bg-clip-text text-transparent">
                                    Skills
                                </span>
                            </h2>
                            <div className="bg-white rounded-2xl shadow-xl shadow-green-100/50 p-8 md:p-12 border border-green-100">
                                <div className="flex flex-wrap gap-3">
                                    {skills.map((skill, index) => (
                                        <span
                                            key={index}
                                            className="bg-gradient-to-r from-green-500 to-green-400 text-white px-6 py-3 rounded-full font-medium hover:from-green-600 hover:to-green-500 hover:scale-105 transition-all duration-200 shadow-lg shadow-green-200/50"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Projects Section */}
                <section className="py-20">
                    <div className="container mx-auto px-6">
                        <div className="max-w-6xl mx-auto">
                            <h2 className="text-4xl font-bold text-slate-800 mb-12 text-center">
                                <span className="bg-gradient-to-r from-green-600 to-green-500 bg-clip-text text-transparent">
                                    Proyek
                                </span>
                            </h2>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {projects.map((project, index) => (
                                    <div key={index} className="group bg-white rounded-2xl shadow-lg shadow-green-100/30 overflow-hidden border border-green-100 hover:shadow-xl hover:shadow-green-200/40 hover:-translate-y-1 transition-all duration-300">
                                        <div className="aspect-video bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                                            <Icon iconNode={Image} className="w-12 h-12 text-white/80" />
                                        </div>
                                        <div className="p-6">
                                            <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-green-600 transition-colors">
                                                {project.name}
                                            </h3>
                                            <p className="text-slate-600 mb-4 leading-relaxed">
                                                {project.description}
                                            </p>
                                            <div className="flex flex-wrap gap-2">
                                                {project.languages.map((lang, langIndex) => (
                                                    <span
                                                        key={langIndex}
                                                        className="text-sm bg-green-50 text-green-700 px-3 py-1 rounded-full border border-green-200 font-medium"
                                                    >
                                                        {lang}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Contact Section */}
                <section className="py-20 bg-gradient-to-r from-green-600 via-green-500 to-green-400 text-white">
                    <div className="container mx-auto px-6">
                        <div className="max-w-4xl mx-auto text-center">
                            <h2 className="text-4xl font-bold mb-12">
                                Kontak
                            </h2>
                            <div className="grid md:grid-cols-2 gap-8 mb-12">
                                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300">
                                    <div className="flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mx-auto mb-4">
                                        <Icon iconNode={Mail} className="w-8 h-8" />
                                    </div>
                                    <h3 className="text-xl font-semibold mb-2">Email</h3>
                                    <p className="text-green-100">john.developer@email.com</p>
                                </div>
                                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300">
                                    <div className="flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mx-auto mb-4">
                                        <Icon iconNode={Phone} className="w-8 h-8" />
                                    </div>
                                    <h3 className="text-xl font-semibold mb-2">Telepon</h3>
                                    <p className="text-green-100">+62 812-3456-7890</p>
                                </div>
                            </div>
                            <div className="flex justify-center space-x-6">
                                <a href="#" className="flex items-center justify-center w-12 h-12 bg-white/20 rounded-full hover:bg-white/30 transition-all duration-200 hover:scale-110">
                                    <Icon iconNode={Github} className="w-6 h-6" />
                                </a>
                                <a href="#" className="flex items-center justify-center w-12 h-12 bg-white/20 rounded-full hover:bg-white/30 transition-all duration-200 hover:scale-110">
                                    <Icon iconNode={Linkedin} className="w-6 h-6" />
                                </a>
                                <a href="#" className="flex items-center justify-center w-12 h-12 bg-white/20 rounded-full hover:bg-white/30 transition-all duration-200 hover:scale-110">
                                    <Icon iconNode={Twitter} className="w-6 h-6" />
                                </a>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </AppShell>
    );
}