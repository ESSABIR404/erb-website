import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Body from "@/components/Body";
import PageWrapper from "@/components/PageWrapper";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
        <Header />
        <Body />
      <Footer />
    </div>
  );
}

