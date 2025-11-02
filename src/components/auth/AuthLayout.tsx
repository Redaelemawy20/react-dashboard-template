import type { ReactNode } from "react";
import { AppLogo } from "@/components/common/AppLogo";

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
  maxWidth?: string;
}

export function AuthLayout({
  children,
  title,
  subtitle,
  maxWidth,
}: AuthLayoutProps) {
  return (
    <div className="min-h-screen w-screen flex flex-col lg:flex-row">
      {/* Left Section - Login Form */}
      <div className="h-screen w-full lg:w-1/2 py-4 bg-background flex flex-col gap-4 justify-between items-center px-8 lg:px-16 xl:px-24 relative">
        {/* Header */}
        <div className="relative block top-0  lg:-left-8 w-full">
          <AppLogo size="md" />
        </div>

        {/* Main Content */}
        <div className="w-full max-w-lg mx-auto px-4">
          <h1
            className={`text-2xl font-bold mb-8 text-center ${maxWidth} mx-auto`}
          >
            {title}
          </h1>
          {subtitle && (
            <p className="text-muted-foreground text-center mb-8">{subtitle}</p>
          )}
          {children}
        </div>

        {/* Footer */}
        <div className=" flex flex-col gap-2 text-foreground text-sm text-center "></div>
      </div>

      {/* Right Section - Graphic */}
      <div className="h-screen flex lg:w-1/2 bg-gradient-to-br from-secondary to-background relative overflow-hidden border-primary border-l-2 rounded-l-[3rem]">
        {/* Header */}

        {/*  Image */}
        <div className="flex-1 flex items-center justify-center relative"></div>

        {/* Promotional Section */}
        <div className="absolute left-[8%] bottom-6 lg:left-16 text-foreground">
          {/* Logo */}
          <div className="mb-4 ">
            <AppLogo size="sm" />
          </div>

          {/* Promotional Text  letter spacing 0 line height 139%*/}

          <div className="text-light mt-2"></div>
        </div>
      </div>
    </div>
  );
}
