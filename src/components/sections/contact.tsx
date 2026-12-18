"use client";
import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { FaLinkedin } from "react-icons/fa6";
import ContactForm from "../ContactForm";
import { config } from "@/data/config";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";

const ContactSection = () => {
  return (
    <SectionWrapper id="contact" className="min-h-screen max-w-7xl mx-auto ">
      <SectionHeader id='contact' className="relative mb-14" title={
        <>
          LET&apos;S WORK <br />
          TOGETHER
        </>} />
      <div className="grid grid-cols-1 md:grid-cols-2 z-[9999] mx-4">
        <Card className="w-full bg-white/70 dark:bg-black/70 backdrop-blur-sm rounded-xl mt-10 md:mt-20">
          <CardHeader>
            <CardTitle className="text-3xl">Get in touch</CardTitle>
            {config.email && (
              <CardDescription>
                Email <a className="underline" href={`mailto:${config.email}`}>{config.email}</a> or use the form below.
              </CardDescription>
            )}
          </CardHeader>
          <CardContent className="space-y-5">
            <a
              href={config.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ className: "cursor-can-hover" })}
            >
              <FaLinkedin aria-hidden="true" className="mr-2 size-4" />
              Message me on LinkedIn
            </a>
            {config.email && <ContactForm />}
          </CardContent>
        </Card>
      </div>
    </SectionWrapper>
  );
};
export default ContactSection;
