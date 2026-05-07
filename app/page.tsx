"use client";

import { HierarchyTree } from "@/components/HierarchyTree";
import { PositionDetail } from "@/components/PositionDetail";

export default function Home() {
    return (
        <main className="min-h-screen p-8 bg-gradient-to-br from-slate-50 to-blue-50">
            <div className="max-w-7xl mx-auto flex flex-col gap-8 h-full">
                {/* Header */}
                <header className="glassmorphism p-6 rounded-2xl flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-blue-500">
                            Organization Hierarchy
                        </h1>
                        <p className="text-gray-500 mt-1">Manage and view your company structure in one place.</p>
                    </div>
                </header>

                {/* Content Area */}
                <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-200px)]">
                    {/* Tree View Panel */}
                    <section className="basis-1/3 glassmorphism rounded-2xl flex flex-col overflow-hidden">
                        <div className="px-6 py-4 border-b border-gray-100 shadow-sm bg-white/50 backdrop-blur-md">
                            <h2 className="font-medium text-gray-800">Hierarchical Structure</h2>
                        </div>
                        <div className="p-4 flex-1 overflow-y-auto">
                            <HierarchyTree />
                        </div>
                    </section>

                    {/* Details / Editor Panel */}
                    <section className="basis-2/3 glassmorphism rounded-2xl flex flex-col shadow-xl">
                        <div className="px-6 py-4 border-b border-gray-100 bg-white/50 backdrop-blur-md">
                            <h2 className="font-medium text-gray-800">Position Management</h2>
                        </div>
                        <div className="p-8 flex-1 overflow-y-auto bg-white/30">
                            <PositionDetail />
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
}
