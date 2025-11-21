import React from "react";
import Link from "next/link";

const page = () => {
  return (
    <div>
      paged
      <div>
        <Link href="/dashboard/archive">archive</Link>
      </div>
    </div>
  );
};

export default page;
