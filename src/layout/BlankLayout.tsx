import React from "react";

export default function BlankLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div>{children}</div>;
}
