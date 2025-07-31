"use client";
import { DirectionAwareHover } from "@/components/ui/direction-aware";

export function DirectionAwareExample() {
  const imageUrl =
    "/images/rocket.jpg";
  return (
    <div className="h-[20rem] relative  flex items-center justify-center">
      <DirectionAwareHover imageUrl={imageUrl}>
        <p className="font-bold text-xl">Blast off to new frontiers</p>
        <p className="font-normal text-sm">Custos Stator - your trusted navigator for a business journey that&apos;s out of this world.</p>
      </DirectionAwareHover>
    </div>
  );
}

export default DirectionAwareExample;
