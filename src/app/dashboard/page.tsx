import React from "react";
import { vedimages } from "./photos.";
import Link from "next/link";
import Image from "next/image";

const page = () => {
  const vedimag: any[] = ["ved", "rev", "hello"];
  return (
    <div>
      <h1>this is 6 images of 7 wonders</h1>
      <div className="flex gap-2">
        {vedimages.map(({ id, src, name }) => (
          <Link href={`/dashboard/${id}`} key={id}>
            <Image alt={name} src={src} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default page;
