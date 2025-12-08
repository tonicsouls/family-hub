"use client";

import React from 'react';
import IsaacsWorld from "@/components/slides/IsaacsWorld";

export default function IsaacPage() {
    return (
        <div className="space-y-6">
            {/* We can reuse the existing component which already has a nice layout */}
            <IsaacsWorld />
        </div>
    );
}
