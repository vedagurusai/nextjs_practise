import React from 'react'

const page = async({params,searchParams
}:{params :Promise<{productid:string}>; searchParams:Promise<{}>;}) => {  
  const ab = ( await params).productid
  const abc = params
  ; 

    console.log(ab)
    console.log("ab")
    // console.log(searchParams);
  return (
    <div><h1>hello</h1></div>
  )
}

export default page