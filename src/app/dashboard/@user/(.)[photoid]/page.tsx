import React from "react";
import { vedimages, vedimage } from "../../photos.";
import Image from "next/image";
import { notFound } from "next/navigation";

const page = async ({ params }: { params: Promise<{ photoid: string }> }) => {
  const { photoid } = await params;
  console.log(photoid);
  const photoidn: number = Number(photoid);

  const photo = vedimages.find((p) => p.id === photoidn)!;
  return (
    <>
      <div>
        <h1>this is hijacked page</h1>
        <Image alt={photo.name} src={photo.src} />
      </div>
    </>
  );
};

export default page;
