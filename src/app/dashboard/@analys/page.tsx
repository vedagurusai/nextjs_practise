import React from "react";
import Link from "next/link";

const page = () => {
  return (
    <div>
      page
      <div>
        <Link href="/dashboard/archive">archive</Link>
      </div>
    </div>
  );
};

export default page;
