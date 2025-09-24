"use client";
import type { NextPage } from "next";
import Head from "next/head";
import Dashboard from "../components/dasboard";

const DashboardPage: NextPage = () => {
  return (
    <>
      <Head>
        <title>AI-Powered Cybersecurity Dashboard</title>
        <meta
          name="description"
          content="Real-time cybersecurity threat detection and response dashboard"
        />
        <link rel="icon" href="/favicon.ico" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <style jsx global>{`
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }

          body {
            font-family: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
            background: #0a1628;
            color: #ffffff;
          }

          button {
            font-family: inherit;
          }
        `}</style>
      </Head>
      <Dashboard />
    </>
  );
};

export default DashboardPage;
