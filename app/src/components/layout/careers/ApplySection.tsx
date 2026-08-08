"use client";

import React, { useState, useRef } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import * as TablerIcons from "@tabler/icons-react";
import type { SVGProps } from "react";
import type { CareersVariant, WhyJoinUsItem } from "../../../types/event";

// Helper to render icons dynamically
const renderIcon = (iconName: string | undefined, className: string) => {
    const icons = TablerIcons as unknown as Record<string, React.ComponentType<SVGProps<SVGSVGElement>>>;
    const IconComp = (iconName && icons[iconName]) ?? TablerIcons.IconSparkles;
    const C = IconComp as React.ComponentType<SVGProps<SVGSVGElement>>;
    return <C className={className} />;
};

export default function ApplySection({ data }: { data: CareersVariant }) {
    const searchParams = useSearchParams();
    const jobId = searchParams.get("job");

    const roles = data.roles ?? [];
    const currentJob = roles.find((r) => r.id === jobId) || roles[0];

    // Form states
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [alternatePhone, setAlternatePhone] = useState("");
    const [currentLocation, setCurrentLocation] = useState("");
    const [noticePeriod, setNoticePeriod] = useState("");
    const [linkedin, setLinkedin] = useState("");
    const [portfolio, setPortfolio] = useState("");
    const [resumeFile, setResumeFile] = useState<File | null>(null);

    // Validation & UX states
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isDragOver, setIsDragOver] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const fileInputRef = useRef<HTMLInputElement>(null);

    const formatBytes = (bytes: number, decimals = 2) => {
        if (!bytes) return "0 Bytes";
        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ["Bytes", "KB", "MB"];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            validateAndSetFile(e.target.files[0]);
        }
    };

    const validateAndSetFile = (file: File) => {
        const validExtensions = ["pdf", "doc", "docx"];
        const fileExt = file.name.split(".").pop()?.toLowerCase();
        
        if (!fileExt || !validExtensions.includes(fileExt)) {
            setErrors((prev) => ({
                ...prev,
                resume: "Unsupported format. Only PDF, DOC, and DOCX are allowed.",
            }));
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setErrors((prev) => ({
                ...prev,
                resume: "File size exceeds 5MB limit.",
            }));
            return;
        }

        setResumeFile(file);
        setErrors((prev) => {
            const copy = { ...prev };
            delete copy.resume;
            return copy;
        });
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragOver(true);
    };

    const handleDragLeave = () => {
        setIsDragOver(false);
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragOver(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            validateAndSetFile(e.dataTransfer.files[0]);
        }
    };

    const handleRemoveFile = () => {
        setResumeFile(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newErrors: Record<string, string> = {};

        if (!fullName.trim()) newErrors.fullName = "Full Name is required";
        if (!email.trim()) {
            newErrors.email = "Email Address is required";
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = "Invalid Email Address";
        }
        if (!phone.trim()) newErrors.phone = "Phone Number is required";
        if (!currentLocation) newErrors.currentLocation = "Current Location is required";
        if (!noticePeriod) newErrors.noticePeriod = "Notice Period is required";
        if (!resumeFile) newErrors.resume = "Current Resume is required";

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            const firstErrField = Object.keys(newErrors)[0];
            const element = document.getElementById(firstErrField);
            element?.scrollIntoView({ behavior: "smooth", block: "center" });
            return;
        }

        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSubmitted(true);
        }, 1500);
    };

    const formConfig = data.applyForm ?? {};
    const locations = formConfig.locations?.length ? formConfig.locations : ["Delhi", "Karnataka", "Mumbai", "Dubai", "Remote", "Other"];
    const noticePeriods = formConfig.noticePeriods?.length ? formConfig.noticePeriods : ["Immediate joiner", "15 Days", "30 Days", "60 Days", "90 Days"];

    if (isSubmitted) {
        return (
            <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 mt-8 md:mt-10 lg:mt-14">
                    <div className="bg-white border border-[#f4d4e1] rounded-[2rem] p-8 md:p-12 text-center shadow-lg shadow-[#d61b58]/5">
                        <div className="w-20 h-20 bg-[#fff5f8] text-[#d61b58] rounded-full flex items-center justify-center mx-auto mb-6">
                            <TablerIcons.IconCircleCheckFilled className="w-12 h-12" />
                        </div>
                        <h2 className="text-3xl font-extrabold text-slate-900 mb-4">{formConfig.successTitle ?? "Application Submitted!"}</h2>
                        <p className="text-slate-600 mb-8 max-w-md mx-auto">
                            {formConfig.successDescription ? formConfig.successDescription.replace("{roleTitle}", currentJob?.title ?? "the selected role") : `Thank you for applying for the ${currentJob?.title ?? "selected role"} position. Our recruiting team will review your profile and get in touch with you shortly.`}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link 
                                href="/src/pages/careers" 
                                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#f4d4e1] bg-white px-8 py-3.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 shadow-sm transition"
                            >
                                <TablerIcons.IconArrowLeft className="w-4 h-4" />
                                {formConfig.backToCareersLabel ?? "Back to Careers"}
                            </Link>
                            <Link 
                                href="/" 
                                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#d61b58] hover:bg-[#b01648] px-8 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#d61b58]/10 transition"
                            >
                                {formConfig.homeLabel ?? "Go to Homepage"}
                            </Link>
                        </div>
                    </div>
                </div>
        );
    }

    return (
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-8 md:mt-10 lg:mt-14">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                    
                    {/* Left Column: Form */}
                    <div className="lg:col-span-2 bg-white border border-[#f4d4e1]/60 p-6 md:p-8 rounded-[2rem] shadow-sm shadow-[#d61b58]/5">
                        <div className="mb-8">
                            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">{formConfig.title ?? "Personal Information"}</h2>
                            <p className="text-slate-500 text-sm mt-1">{formConfig.subtitle ?? "Please provide your personal details."}</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Full Name */}
                                <div id="fullName" className="space-y-1.5">
                                    <label className="text-sm font-semibold text-slate-700">
                                        Full Name <span className="text-red-500">*</span>
                                    </label>
                                    <input 
                                        type="text" 
                                        placeholder="Enter your full name"
                                        value={fullName}
                                        onChange={(e) => setFullName(e.target.value)}
                                        className={`w-full border rounded-xl px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#d61b58] focus:border-transparent transition-all ${
                                            errors.fullName ? "border-red-400 focus:ring-red-400" : "border-slate-200"
                                        }`}
                                    />
                                    {errors.fullName && <p className="text-xs text-red-500 mt-1 font-medium">{errors.fullName}</p>}
                                </div>

                                {/* Email Address */}
                                <div id="email" className="space-y-1.5">
                                    <label className="text-sm font-semibold text-slate-700">
                                        Email Address <span className="text-red-500">*</span>
                                    </label>
                                    <input 
                                        type="email" 
                                        placeholder="Enter your email address"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className={`w-full border rounded-xl px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#d61b58] focus:border-transparent transition-all ${
                                            errors.email ? "border-red-400 focus:ring-red-400" : "border-slate-200"
                                        }`}
                                    />
                                    {errors.email && <p className="text-xs text-red-500 mt-1 font-medium">{errors.email}</p>}
                                </div>

                                {/* Phone Number */}
                                <div id="phone" className="space-y-1.5">
                                    <label className="text-sm font-semibold text-slate-700">
                                        Phone Number <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                                            <TablerIcons.IconPhone className="h-5 w-5" />
                                        </span>
                                        <input 
                                            type="tel" 
                                            placeholder="Enter your phone number"
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                            className={`w-full border rounded-xl pl-11 pr-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#d61b58] focus:border-transparent transition-all ${
                                                errors.phone ? "border-red-400 focus:ring-red-400" : "border-slate-200"
                                            }`}
                                        />
                                    </div>
                                    {errors.phone && <p className="text-xs text-red-500 mt-1 font-medium">{errors.phone}</p>}
                                </div>

                                {/* Alternate Number */}
                                <div className="space-y-1.5">
                                    <label className="text-sm font-semibold text-slate-700">Alternate Number</label>
                                    <div className="relative">
                                        <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                                            <TablerIcons.IconPhone className="h-5 w-5" />
                                        </span>
                                        <input 
                                            type="tel" 
                                            placeholder="Enter alternate number"
                                            value={alternatePhone}
                                            onChange={(e) => setAlternatePhone(e.target.value)}
                                            className="w-full border border-slate-200 rounded-xl pl-11 pr-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#d61b58] focus:border-transparent transition-all"
                                        />
                                    </div>
                                </div>

                                {/* Current Location */}
                                <div id="currentLocation" className="space-y-1.5">
                                    <label className="text-sm font-semibold text-slate-700">
                                        Current Location <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                                            <TablerIcons.IconMapPin className="h-5 w-5" />
                                        </span>
                                        <select 
                                            value={currentLocation}
                                            onChange={(e) => setCurrentLocation(e.target.value)}
                                            className={`w-full border rounded-xl pl-11 pr-10 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#d61b58] focus:border-transparent transition-all appearance-none bg-white ${
                                                errors.currentLocation ? "border-red-400 focus:ring-red-400" : "border-slate-200"
                                            }`}
                                        >
                                            <option value="">Select your location</option>
                                            {locations.map((loc, i) => (
                                                <option key={i} value={loc}>{loc}</option>
                                            ))}
                                        </select>
                                        <span className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-slate-400">
                                            <TablerIcons.IconChevronDown className="h-5 w-5" />
                                        </span>
                                    </div>
                                    {errors.currentLocation && <p className="text-xs text-red-500 mt-1 font-medium">{errors.currentLocation}</p>}
                                </div>

                                {/* Notice Period */}
                                <div id="noticePeriod" className="space-y-1.5">
                                    <label className="text-sm font-semibold text-slate-700">
                                        Notice Period <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <select 
                                            value={noticePeriod}
                                            onChange={(e) => setNoticePeriod(e.target.value)}
                                            className={`w-full border rounded-xl px-4 pr-10 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#d61b58] focus:border-transparent transition-all appearance-none bg-white ${
                                                errors.noticePeriod ? "border-red-400 focus:ring-red-400" : "border-slate-200"
                                            }`}
                                        >
                                            <option value="">Select notice period</option>
                                            {noticePeriods.map((np, i) => (
                                                <option key={i} value={np}>{np}</option>
                                            ))}
                                        </select>
                                        <span className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-slate-400">
                                            <TablerIcons.IconChevronDown className="h-5 w-5" />
                                        </span>
                                    </div>
                                    {errors.noticePeriod && <p className="text-xs text-red-500 mt-1 font-medium">{errors.noticePeriod}</p>}
                                </div>

                                {/* LinkedIn Profile */}
                                <div className="space-y-1.5">
                                    <label className="text-sm font-semibold text-slate-700">LinkedIn Profile</label>
                                    <input 
                                        type="url" 
                                        placeholder="https://linkedin.com/in/yourprofile"
                                        value={linkedin}
                                        onChange={(e) => setLinkedin(e.target.value)}
                                        className="w-full border border-slate-200 rounded-xl px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#d61b58] focus:border-transparent transition-all"
                                    />
                                </div>

                                {/* Portfolio / Website */}
                                <div className="space-y-1.5">
                                    <label className="text-sm font-semibold text-slate-700 font-sans">Portfolio / Website (if any)</label>
                                    <input 
                                        type="url" 
                                        placeholder="https://yourwebsite.com"
                                        value={portfolio}
                                        onChange={(e) => setPortfolio(e.target.value)}
                                        className="w-full border border-slate-200 rounded-xl px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#d61b58] focus:border-transparent transition-all"
                                    />
                                </div>
                            </div>

                            {/* Resume Upload Box */}
                            <div id="resume" className="space-y-2">
                                <label className="text-sm font-semibold text-slate-700">
                                    Current Resume <span className="text-red-500">*</span>
                                </label>
                                
                                <div 
                                    onDragOver={handleDragOver}
                                    onDragLeave={handleDragLeave}
                                    onDrop={handleDrop}
                                    className={`relative border-2 border-dashed rounded-[1.5rem] p-8 text-center transition-all ${
                                        isDragOver 
                                            ? "border-[#d61b58] bg-[#fff5f8]" 
                                            : errors.resume 
                                                ? "border-red-300 bg-red-50/20" 
                                                : "border-slate-200 bg-slate-50/50 hover:bg-slate-50 hover:border-slate-300"
                                    }`}
                                >
                                    <input 
                                        type="file" 
                                        ref={fileInputRef}
                                        accept=".pdf,.doc,.docx"
                                        onChange={handleFileChange}
                                        className="hidden"
                                    />

                                    {resumeFile ? (
                                        <div className="flex flex-col items-center justify-center space-y-3">
                                            <div className="w-14 h-14 bg-[#fff5f8] rounded-full flex items-center justify-center text-[#d61b58] shadow-sm">
                                                <TablerIcons.IconFileText className="w-8 h-8" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-slate-800 max-w-md truncate mx-auto">{resumeFile.name}</p>
                                                <p className="text-xs text-slate-500 mt-0.5">{formatBytes(resumeFile.size)}</p>
                                            </div>
                                            <button 
                                                type="button"
                                                onClick={handleRemoveFile}
                                                className="inline-flex items-center gap-1.5 text-xs font-bold text-red-500 hover:text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-full transition"
                                            >
                                                Remove Resume
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-center justify-center cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                                            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-slate-400 shadow-sm mb-4 border border-slate-100">
                                                <TablerIcons.IconCloudUpload className="w-8 h-8" />
                                            </div>
                                            <p className="text-sm font-semibold text-slate-800">
                                                Drag & drop your file here
                                            </p>
                                            <p className="text-xs text-slate-500 mt-1">or</p>
                                            <button 
                                                type="button"
                                                className="mt-3 inline-flex items-center justify-center rounded-xl bg-[#d61b58] hover:bg-[#b01648] px-5 py-2 text-xs font-semibold text-white shadow-sm transition"
                                            >
                                                Choose File
                                            </button>
                                        </div>
                                    )}
                                </div>
                                <div className="flex justify-between items-center px-1">
                                    <p className="text-slate-400 text-[11px]">Supported formats: PDF, DOC, DOCX (Max size: 5MB)</p>
                                    {errors.resume && <p className="text-xs text-red-500 font-semibold">{errors.resume}</p>}
                                </div>
                            </div>

                            {/* Submit Button */}
                            <div className="pt-4">
                                <button 
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#d61b58] hover:bg-[#b01648] px-8 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#d61b58]/10 hover:shadow-lg disabled:opacity-75 transition-all group"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <TablerIcons.IconLoader2 className="w-4 h-4 animate-spin" />
                                            Submitting...
                                        </>
                                    ) : (
                                        <>
                                            {formConfig.submitLabel ?? "Save & Continue"}
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Right Column: Job Details & Why Join Us */}
                    <div className="space-y-6">
                        
                        {/* Job Details Card */}
                        <div className="bg-white border border-[#f4d4e1]/60 p-6 rounded-[2rem] shadow-sm shadow-[#d61b58]/5">
                            <h3 className="text-lg font-extrabold text-slate-900 tracking-tight mb-2">{formConfig.jobDetailsTitle ?? "Job Details"}</h3>

                            <div className="flex items-center gap-4 bg-[#fff5f8] rounded-2xl p-4 mb-6 border border-[#fde8ef]">
                                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-[#d61b58] shadow-sm border border-[#f4d4e1]/40">
                                    <TablerIcons.IconBriefcase className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-slate-900 leading-tight">
                                        {currentJob?.title ?? "Position Details"}
                                    </h4>
                                    <p className="text-[11px] uppercase tracking-wider text-[#d61b58] font-semibold mt-0.5">
                                        {currentJob?.department}
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                {/* Department */}
                                <div className="flex items-start gap-3 text-sm">
                                    <TablerIcons.IconHierarchy className="w-5 h-5 text-slate-400 mt-0.5" />
                                    <div>
                                        <p className="text-slate-400 text-xs">Department</p>
                                        <p className="font-semibold text-slate-800 mt-0.5">{currentJob?.department || "Operations & Production"}</p>
                                    </div>
                                </div>
                                
                                {/* Location */}
                                <div className="flex items-start gap-3 text-sm">
                                    <TablerIcons.IconMapPin className="w-5 h-5 text-slate-400 mt-0.5" />
                                    <div>
                                        <p className="text-slate-400 text-xs">Location</p>
                                        <p className="font-semibold text-slate-800 mt-0.5">{currentJob?.location || "Delhi"}</p>
                                    </div>
                                </div>

                                {/* Experience */}
                                <div className="flex items-start gap-3 text-sm">
                                    <TablerIcons.IconCalendarTime className="w-5 h-5 text-slate-400 mt-0.5" />
                                    <div>
                                        <p className="text-slate-400 text-xs">Experience</p>
                                        <p className="font-semibold text-slate-800 mt-0.5">{currentJob?.experience || "3 - 5 Years"}</p>
                                    </div>
                                </div>

                                {/* Job Type */}
                                <div className="flex items-start gap-3 text-sm">
                                    <TablerIcons.IconCircleDot className="w-5 h-5 text-slate-400 mt-0.5" />
                                    <div>
                                        <p className="text-slate-400 text-xs">Job Type</p>
                                        <p className="font-semibold text-slate-800 mt-0.5">{currentJob?.type || "Full-time"}</p>
                                    </div>
                                </div>

                                {/* Divider */}
                                <div className="border-t border-slate-100 my-4" />

                                {/* Posted On */}
                                <div className="flex items-start gap-3 text-sm">
                                    <TablerIcons.IconClock className="w-5 h-5 text-slate-400 mt-0.5" />
                                    <div>
                                        <p className="text-slate-400 text-xs">Posted On</p>
                                        <p className="font-semibold text-slate-800 mt-0.5">{currentJob?.postedOn || "20 May, 2024"}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Why Join Us? Card */}
                        {data.whyJoinUs && data.whyJoinUs.length > 0 && (
                            <div className="bg-white border border-[#f4d4e1]/60 p-6 rounded-[2rem] shadow-sm shadow-[#d61b58]/5">
                                <h3 className="text-lg font-extrabold text-slate-900 tracking-tight mb-2">{formConfig.whyJoinUsTitle ?? "Why Join Us?"}</h3>

                                <div className="space-y-5">
                                    {data.whyJoinUs.map((item: WhyJoinUsItem, index: number) => (
                                        <div key={index} className="flex gap-4 items-start">
                                            <div className="w-10 h-10 bg-[#fff5f8] rounded-xl flex items-center justify-center text-[#d61b58] shrink-0 shadow-sm border border-[#fde8ef]">
                                                {renderIcon(item.icon, "w-5 h-5")}
                                            </div>
                                            <div>
                                                <h4 className="text-sm font-bold text-slate-800 leading-tight">{item.title}</h4>
                                                <p className="text-xs text-slate-500 mt-1 leading-normal">{item.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                        
                    </div>
                </div>
            </div>
    );
}
