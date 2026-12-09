"use client";

export default function Background() {
  return (
    <>
      <div className="fixed inset-0 -z-50 overflow-hidden">
        <div className="absolute w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-3xl top-[-150px] left-[-150px]" />

        <div className="absolute w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl bottom-[-150px] right-[-100px]" />

        <div className="absolute inset-0 bg-[#030712]" />
      </div>
    </>
  );
}