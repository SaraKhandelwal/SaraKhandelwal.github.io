"use client";
import React from "react";
import { config } from "@/data/config";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";

const ContactSection = () => (
  <SectionWrapper id="contact" className="min-h-screen max-w-7xl mx-auto px-4">
    <SectionHeader id="contact" className="relative mb-14" title="Contact" />
    <ul className="relative z-10 space-y-4 text-center text-xl underline">
      <li><a href={`mailto:${config.email}`}>{config.email}</a></li>
      <li><a href={config.social.linkedin} target="_blank" rel="noopener">LinkedIn</a></li>
      <li><a href={config.social.github} target="_blank" rel="noopener">GitHub</a></li>
    </ul>
  </SectionWrapper>
);
export default ContactSection;
