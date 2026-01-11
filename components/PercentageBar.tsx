import React from 'react';
import { motion } from 'framer-motion';

interface PercentageBarProps {
  label: string;
  value: number;
}

export const PercentageBar: React.FC<PercentageBarProps> = ({ label, value }) => {
  return (
    <div className="mb-4">
      <div className="flex justify-between mb-1 font-hand text-xl text-pencil">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="w-full h-4 border-2 border-pencil rounded-full p-0.5 relative">
        <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${value}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="h-full bg-pencil-light opacity-80 rounded-full"
            style={{
                borderRadius: '5px 2px 3px 6px' // Irregular rounding
            }}
        />
        {/* Scribble effect overlay */}
        <motion.div 
            className="absolute top-0 left-0 h-full w-full pointer-events-none opacity-20"
            style={{
                backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 2px, #000 2px, #000 3px)'
            }}
        />
      </div>
    </div>
  );
};