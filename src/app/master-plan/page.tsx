"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { MasterPlan } from "@/components/ui/master-plan";

export default function MasterPlanPage() {
  return (
    <div className="pt-24 pb-0 bg-background min-h-screen flex flex-col">
      <div className="container mx-auto px-4 md:px-6 py-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <Link href="/rainbow-resort" className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors font-medium mb-2">
              <ArrowLeft size={20} /> Back to Resort
            </Link>
            <h1 className="text-3xl md:text-5xl font-bold text-primary">Interactive Master Plan</h1>
            <p className="text-on-surface-variant mt-2">Rainbow Family Resort - Phase 1 & 2</p>
          </div>
        </div>

        <div className="bg-surface-container-low p-4 rounded-3xl shadow-sm border border-on-surface/10">
          <div className="flex items-center gap-2 text-sm text-on-surface-variant mb-4 px-2">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-surface-container text-xs font-bold text-on-surface">i</span>
            Pinch or scroll to zoom. Drag to pan. Click on any colored plot to view details.
          </div>
          
          <MasterPlan />
          
        </div>
      </div>
    </div>
  );
}
