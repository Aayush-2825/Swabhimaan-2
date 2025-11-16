"use client"
import React from "react";
import { motion } from "framer-motion";

const MotionDiv = ({children} : { children: React.ReactNode; }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.1 }}
    >
        {children}
    </motion.div>
  );
};

export default MotionDiv;
